import React, { useState, useEffect, useRef, useCallback } from "react";

/* =========================================================================
   GLOBAL STYLES
   ========================================================================= */
const injectStyles = () => {
  if (document.getElementById("app-styles")) return;
  const style = document.createElement("style");
  style.id = "app-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    @keyframes coinFloat {
      0%   { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
      60%  { transform: translateY(-120px) scale(1.4) rotate(15deg); opacity: 1; }
      100% { transform: translateY(-220px) scale(0.7) rotate(30deg); opacity: 0; }
    }
    @keyframes coinRain {
      0%   { transform: translateY(-10px) translateX(0) rotate(0deg) scale(0.8); opacity: 0; }
      15%  { opacity: 1; }
      100% { transform: translateY(110vh) translateX(var(--tx)) rotate(var(--rot)) scale(1.1); opacity: 0; }
    }
    @keyframes pulseRing {
      0%   { transform: scale(0.8); opacity: 0.9; }
      70%  { transform: scale(2.2); opacity: 0; }
      100% { transform: scale(2.2); opacity: 0; }
    }
    @keyframes slideUp {
      from { transform: translateY(28px); opacity: 0; }
      to   { transform: translateY(0); opacity: 1; }
    }
    @keyframes slideInRight {
      from { transform: translateX(18px); opacity: 0; }
      to   { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideInLeft {
      from { transform: translateX(-18px); opacity: 0; }
      to   { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes popIn {
      0%   { transform: scale(0.5); opacity: 0; }
      70%  { transform: scale(1.14); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      40%  { transform: translateY(-7px); }
      70%  { transform: translateY(-3px); }
    }
    @keyframes spinIn {
      from { transform: rotate(-180deg) scale(0); opacity: 0; }
      to   { transform: rotate(0deg) scale(1); opacity: 1; }
    }
    @keyframes gradientShift {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes toastSlide {
      0%   { transform: translateX(-50%) translateY(-80px) scale(0.85); opacity: 0; }
      30%  { transform: translateX(-50%) translateY(0) scale(1.04); opacity: 1; }
      85%  { transform: translateX(-50%) translateY(0) scale(1); opacity: 1; }
      100% { transform: translateX(-50%) translateY(-80px) scale(0.9); opacity: 0; }
    }
    @keyframes correctPop {
      0%   { transform: scale(0) rotate(-20deg); }
      60%  { transform: scale(1.3) rotate(5deg); }
      100% { transform: scale(1) rotate(0deg); }
    }
    @keyframes numberRoll {
      from { transform: translateY(100%); opacity: 0; }
      to   { transform: translateY(0); opacity: 1; }
    }
    @keyframes tabPop {
      0%   { transform: scale(1); }
      50%  { transform: scale(1.22); }
      100% { transform: scale(1); }
    }
    @keyframes typing {
      0%, 60%, 100% { opacity: 0.2; transform: translateY(0); }
      30%  { opacity: 1; transform: translateY(-5px); }
    }
    @keyframes checkDraw {
      from { stroke-dashoffset: 30; }
      to   { stroke-dashoffset: 0; }
    }
    @keyframes glowPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(255,171,64,0.4); }
      50%  { box-shadow: 0 0 0 10px rgba(255,171,64,0); }
    }
    @keyframes msgIn {
      0%   { transform: scale(0.88) translateY(6px); opacity: 0; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    @keyframes reactionPop {
      0%   { transform: scale(0) rotate(-30deg); opacity: 0; }
      60%  { transform: scale(1.4) rotate(5deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    @keyframes ripple {
      0%   { transform: scale(1); opacity: 0.35; }
      100% { transform: scale(3); opacity: 0; }
    }

    .game-card { transition: transform 0.15s ease, box-shadow 0.15s ease; }
    .game-card:active { transform: scale(0.96) !important; }
    .nav-btn { transition: transform 0.2s cubic-bezier(.34,1.56,.64,1); }
    .chat-row { transition: background 0.15s ease; }
    .chat-row:active { background: #F5F5F7 !important; }
    .num-btn { transition: transform 0.12s cubic-bezier(.34,1.56,.64,1), background 0.12s; }
    .num-btn:active { transform: scale(0.88) !important; }
    .opt-btn { transition: all 0.18s ease; }
    .send-btn:active { transform: scale(0.9) !important; }
    input:focus { outline: none; }
    ::-webkit-scrollbar { display: none; }
    scrollbar-width: none;
  `;
  document.head.appendChild(style);
};

/* =========================================================================
   COIN ICON  (no currency symbol, just a shiny coin)
   ========================================================================= */
function CoinIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="14" fill="url(#cg1)" />
      <circle cx="16" cy="16" r="11" fill="url(#cg2)" opacity="0.5" />
      <ellipse cx="12" cy="11" rx="3.5" ry="2" fill="rgba(255,255,255,0.38)" transform="rotate(-20 12 11)" />
      <circle cx="16" cy="16" r="6.5" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
      <defs>
        <radialGradient id="cg1" cx="35%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#FFE96A" />
          <stop offset="55%" stopColor="#FFB830" />
          <stop offset="100%" stopColor="#E07800" />
        </radialGradient>
        <radialGradient id="cg2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4A0" />
          <stop offset="100%" stopColor="#FF9500" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* =========================================================================
   COIN RAIN
   ========================================================================= */
function CoinRain({ active, onDone }) {
  const coins = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${8 + Math.random() * 84}%`,
    delay: `${Math.random() * 0.6}s`,
    duration: `${0.9 + Math.random() * 0.7}s`,
    tx: `${(Math.random() - 0.5) * 60}px`,
    rot: `${(Math.random() - 0.5) * 360}deg`,
    size: 18 + Math.floor(Math.random() * 14),
  }));
  useEffect(() => {
    if (!active) return;
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [active, onDone]);
  if (!active) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none" }}>
      {coins.map((c) => (
        <div key={c.id} style={{
          position: "absolute", top: 0, left: c.left,
          width: c.size, height: c.size,
          "--tx": c.tx, "--rot": c.rot,
          animation: `coinRain ${c.duration} ${c.delay} ease-in forwards`,
        }}>
          <CoinIcon size={c.size} />
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   FLOATING +COIN
   ========================================================================= */
function FloatingCoin({ x, y, amount, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1000); return () => clearTimeout(t); }, [onDone]);
  return (
    <div style={{
      position: "fixed", left: x, top: y, zIndex: 8888, pointerEvents: "none",
      animation: "coinFloat 1s cubic-bezier(.22,1,.36,1) forwards",
      display: "flex", alignItems: "center", gap: 5,
      background: "linear-gradient(135deg,#FFC267,#FF6B1A)",
      color: "#fff", fontWeight: 800, fontSize: 15,
      padding: "5px 12px 5px 6px", borderRadius: 999,
      boxShadow: "0 4px 16px rgba(255,107,26,0.45)",
    }}>
      <CoinIcon size={16} />+{amount}
    </div>
  );
}

/* =========================================================================
   TOAST
   ========================================================================= */
function Toast({ message, show }) {
  return (
    <div style={{
      position: "fixed", top: 22, left: "50%", zIndex: 9990, pointerEvents: "none",
      animation: show ? "toastSlide 2.3s cubic-bezier(.34,1.56,.64,1) forwards" : "none",
      opacity: show ? 1 : 0,
      background: "linear-gradient(135deg,#1C1C1E,#2D2D30)",
      color: "#fff", padding: "11px 18px", borderRadius: 16,
      fontSize: 13.5, fontWeight: 700,
      display: "flex", alignItems: "center", gap: 9,
      boxShadow: "0 10px 32px rgba(0,0,0,0.28)",
      whiteSpace: "nowrap",
    }}>
      <div style={{ animation: show ? "bounce 0.6s 0.2s ease" : "none" }}>
        <CoinIcon size={22} />
      </div>
      {message}
    </div>
  );
}

/* =========================================================================
   COIN BADGE — header (no currency symbol)
   ========================================================================= */
function CoinBadge({ amount, animate }) {
  const [displayed, setDisplayed] = useState(amount);
  const [rolling, setRolling] = useState(false);
  const prev = useRef(amount);
  useEffect(() => {
    if (amount !== prev.current) {
      setRolling(true);
      const t = setTimeout(() => { setDisplayed(amount); setRolling(false); prev.current = amount; }, 300);
      return () => clearTimeout(t);
    }
  }, [amount]);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6,
      background: "linear-gradient(135deg,#FFF4E6,#FFE8CC)",
      border: "1.5px solid #FFD49A", borderRadius: 999,
      padding: "5px 12px 5px 5px",
      boxShadow: animate ? "0 0 0 5px rgba(255,179,64,0.18)" : "0 2px 8px rgba(255,140,0,0.1)",
      animation: animate ? "glowPulse 0.5s ease" : "none",
      transition: "box-shadow 0.3s",
    }}>
      <div style={{ animation: animate ? "spinIn 0.5s cubic-bezier(.34,1.56,.64,1)" : "none" }}>
        <CoinIcon size={24} />
      </div>
      <div style={{ overflow: "hidden", height: 20 }}>
        <span style={{
          display: "block", fontWeight: 800, fontSize: 14.5,
          color: "#B85C00", fontVariantNumeric: "tabular-nums",
          animation: rolling ? "numberRoll 0.3s ease" : "none",
        }}>
          {displayed.toLocaleString("tr-TR")}
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   ICONS
   ========================================================================= */
const IconHome = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M5 11.5 12 5l7 6.5M6.5 10.2V18c0 .55.45 1 1 1h3.2v-4.4c0-.5.4-.9.9-.9h1.8c.5 0 .9.4.9.9V19h3.2c.55 0 1-.45 1-1v-7.8"
      stroke={active ? "url(#hg)" : "#C7C7CC"} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" fill="none" />
    <defs><linearGradient id="hg" x1="5" y1="5" x2="19" y2="19" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#FFA84D" /><stop offset="100%" stopColor="#FF6B1A" />
    </linearGradient></defs>
  </svg>
);
const IconChat = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M12 3.5C6.7 3.5 2.5 7.1 2.5 11.5c0 2.5 1.35 4.75 3.5 6.2-.12 1.05-.55 2.1-1.25 3 1.4-.15 2.7-.7 3.75-1.45 1.1.35 2.3.55 3.5.55 5.3 0 9.5-3.6 9.5-8 0-4.4-4.2-8-9.5-8Z"
      fill={active ? "url(#cg)" : "#C7C7CC"} />
    <defs><linearGradient id="cg" x1="2.5" y1="3.5" x2="21.5" y2="20.7" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#3DD66B" /><stop offset="100%" stopColor="#0FAE54" />
    </linearGradient></defs>
  </svg>
);
const IconPlay = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M7.5 9h9a4 4 0 0 1 3.95 4.6l-.5 3.1a2.3 2.3 0 0 1-4.13 1l-.97-1.45a1.6 1.6 0 0 0-1.33-.72h-1.04c-.53 0-1.02.27-1.33.72l-.97 1.45a2.3 2.3 0 0 1-4.13-1l-.5-3.1A4 4 0 0 1 7.5 9Z"
      fill={active ? "url(#pg)" : "#C7C7CC"} />
    <path d="M9.3 12.1v2.4M8.1 13.3h2.4" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="15" cy="12.6" r="0.75" fill="#fff" />
    <circle cx="16.6" cy="14.2" r="0.75" fill="#fff" />
    <defs><linearGradient id="pg" x1="3.5" y1="9" x2="20.5" y2="18.5" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#3A5BD9" /><stop offset="100%" stopColor="#1B2B6B" />
    </linearGradient></defs>
  </svg>
);
const IconProfile = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8.7" r="3.4" fill={active ? "url(#prg)" : "#C7C7CC"} />
    <path d="M5 19c.9-3.4 3.7-5.2 7-5.2s6.1 1.8 7 5.2"
      stroke={active ? "url(#prg)" : "#C7C7CC"} strokeWidth="2" strokeLinecap="round" fill="none" />
    <defs><linearGradient id="prg" x1="5" y1="3.5" x2="19" y2="19" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#C16BE0" /><stop offset="100%" stopColor="#8A2BD9" />
    </linearGradient></defs>
  </svg>
);
const IconBack = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M15 5l-7 7 7 7" stroke="#1C1C1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconChevron = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M9 6l6 6-6 6" stroke="#D0D0D5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const IconClose = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M6 6l12 12M18 6L6 18" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* =========================================================================
   CHESS
   ========================================================================= */
const initialBoard = () => ([
  ["bR","bN","bB","bQ","bK","bB","bN","bR"],
  ["bP","bP","bP","bP","bP","bP","bP","bP"],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  ["wP","wP","wP","wP","wP","wP","wP","wP"],
  ["wR","wN","wB","wQ","wK","wB","wN","wR"],
]);
const PIECE_GLYPH = { wK:"♔",wQ:"♕",wR:"♖",wB:"♗",wN:"♘",wP:"♙",bK:"♚",bQ:"♛",bR:"♜",bB:"♝",bN:"♞",bP:"♟" };
function inBounds(r,c){return r>=0&&r<8&&c>=0&&c<8}
function getRawMoves(board,r,c){
  const piece=board[r][c];if(!piece)return[];
  const color=piece[0],type=piece[1],enemy=color==="w"?"b":"w",moves=[];
  const slide=(dirs)=>{for(const[dr,dc]of dirs){let nr=r+dr,nc=c+dc;while(inBounds(nr,nc)){const t=board[nr][nc];if(!t)moves.push([nr,nc]);else{if(t[0]===enemy)moves.push([nr,nc]);break}nr+=dr;nc+=dc}}};
  if(type==="P"){const dir=color==="w"?-1:1,sr=color==="w"?6:1;if(inBounds(r+dir,c)&&!board[r+dir][c]){moves.push([r+dir,c]);if(r===sr&&!board[r+2*dir][c])moves.push([r+2*dir,c])}for(const dc of[-1,1]){const nr=r+dir,nc=c+dc;if(inBounds(nr,nc)&&board[nr][nc]&&board[nr][nc][0]===enemy)moves.push([nr,nc])}}
  else if(type==="N"){for(const[dr,dc]of[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){const nr=r+dr,nc=c+dc;if(inBounds(nr,nc)&&(!board[nr][nc]||board[nr][nc][0]===enemy))moves.push([nr,nc])}}
  else if(type==="B")slide([[-1,-1],[-1,1],[1,-1],[1,1]]);
  else if(type==="R")slide([[-1,0],[1,0],[0,-1],[0,1]]);
  else if(type==="Q")slide([[-1,-1],[-1,1],[1,-1],[1,1],[-1,0],[1,0],[0,-1],[0,1]]);
  else if(type==="K"){for(const[dr,dc]of[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){const nr=r+dr,nc=c+dc;if(inBounds(nr,nc)&&(!board[nr][nc]||board[nr][nc][0]===enemy))moves.push([nr,nc])}}
  return moves;
}
function findKing(board,color){for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(board[r][c]===color+"K")return[r,c];return null}
function isSquareAttacked(board,r,c,byColor){for(let rr=0;rr<8;rr++)for(let cc=0;cc<8;cc++){const p=board[rr][cc];if(p&&p[0]===byColor){if(getRawMoves(board,rr,cc).some(([mr,mc])=>mr===r&&mc===c))return true}}return false}
function applyMove(board,from,to){const nb=board.map(row=>row.slice());nb[to[0]][to[1]]=nb[from[0]][from[1]];nb[from[0]][from[1]]=null;if(nb[to[0]][to[1]]==="wP"&&to[0]===0)nb[to[0]][to[1]]="wQ";if(nb[to[0]][to[1]]==="bP"&&to[0]===7)nb[to[0]][to[1]]="bQ";return nb}
function getLegalMoves(board,r,c){const piece=board[r][c];if(!piece)return[];const color=piece[0];return getRawMoves(board,r,c).filter(([tr,tc])=>{const nb=applyMove(board,[r,c],[tr,tc]);const king=findKing(nb,color);return!king||!isSquareAttacked(nb,king[0],king[1],color==="w"?"b":"w")})}
function getAllLegalMoves(board,color){const all=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(board[r][c]&&board[r][c][0]===color){for(const m of getLegalMoves(board,r,c))all.push({from:[r,c],to:m})}return all}
const PIECE_VALUE={P:1,N:3,B:3,R:5,Q:9,K:0};
function pickBotMove(board,color){const moves=getAllLegalMoves(board,color);if(!moves.length)return null;return moves.map(m=>({...m,score:(board[m.to[0]][m.to[1]]?PIECE_VALUE[board[m.to[0]][m.to[1]][1]]:0)+Math.random()*0.6})).sort((a,b)=>b.score-a.score)[0]}

function ChessGame({ onWin, onExit }) {
  const [board,setBoard]=useState(initialBoard);
  const [turn,setTurn]=useState("w");
  const [selected,setSelected]=useState(null);
  const [legalMoves,setLegalMoves]=useState([]);
  const [status,setStatus]=useState("Sıra sende");
  const [gameOver,setGameOver]=useState(false);
  const [lastMove,setLastMove]=useState(null);
  const botThinking=useRef(false);
  useEffect(()=>{
    if(turn==="b"&&!gameOver&&!botThinking.current){
      botThinking.current=true;
      setTimeout(()=>{
        const move=pickBotMove(board,"b");
        if(!move){setStatus("Oyun bitti");setGameOver(true);botThinking.current=false;return}
        const nb=applyMove(board,move.from,move.to);
        setBoard(nb);setLastMove(move);setTurn("w");botThinking.current=false;evaluate(nb,"w");
      },700);
    }
  },[turn,board,gameOver]);
  function evaluate(nb,next){
    const moves=getAllLegalMoves(nb,next);
    const king=findKing(nb,next);
    const inChk=king&&isSquareAttacked(nb,king[0],king[1],next==="w"?"b":"w");
    if(!moves.length){if(inChk){setStatus(next==="w"?"Mat oldun":"Kazandın! 🎉");setGameOver(true);if(next==="b")onWin();}else{setStatus("Pat — berabere");setGameOver(true);}}
    else setStatus(inChk?(next==="w"?"♔ Şah!":"Şah çektin"):(next==="w"?"Sıra sende":"Bot düşünüyor..."));
  }
  function handleClick(r,c){
    if(turn!=="w"||gameOver)return;
    const piece=board[r][c];
    if(selected){
      const legal=legalMoves.some(([mr,mc])=>mr===r&&mc===c);
      if(legal){const nb=applyMove(board,selected,[r,c]);setBoard(nb);setLastMove({from:selected,to:[r,c]});setSelected(null);setLegalMoves([]);setTurn("b");evaluate(nb,"b");return}
      if(piece&&piece[0]==="w"){setSelected([r,c]);setLegalMoves(getLegalMoves(board,r,c));return}
      setSelected(null);setLegalMoves([]);return;
    }
    if(piece&&piece[0]==="w"){setSelected([r,c]);setLegalMoves(getLegalMoves(board,r,c))}
  }
  const isLastMove=(r,c)=>lastMove&&((lastMove.from[0]===r&&lastMove.from[1]===c)||(lastMove.to[0]===r&&lastMove.to[1]===c));
  return(
    <div style={{minHeight:"100vh",background:"#F7F8FC",paddingBottom:40,fontFamily:"Inter,sans-serif"}}>
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"16px 16px 10px",background:"#fff",borderBottom:"1px solid #ECEEF5",position:"sticky",top:0,zIndex:5}}>
        <button onClick={onExit} style={{background:"none",border:"none",padding:4,cursor:"pointer"}}><IconBack/></button>
        <div style={{fontWeight:800,fontSize:17,color:"#1C1C1E",flex:1}}>Satranç</div>
        <div style={{background:"linear-gradient(135deg,#E8EDFF,#D5DCFF)",color:"#1B2B6B",fontSize:11.5,fontWeight:700,padding:"5px 11px",borderRadius:10}}>Bot: Kolay</div>
      </div>
      <div style={{padding:"14px 16px 0",textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:7,fontSize:13.5,fontWeight:700,background:"#fff",padding:"8px 18px",borderRadius:14,border:"1px solid #ECEEF5",color:gameOver?"#1B2B6B":"#5A5A60",animation:gameOver?"popIn 0.5s cubic-bezier(.34,1.56,.64,1)":"none"}}>{status}</div>
      </div>
      <div style={{display:"flex",justifyContent:"center",padding:"16px 16px 8px"}}>
        <div style={{width:336,height:336,display:"grid",gridTemplateColumns:"repeat(8,1fr)",borderRadius:16,overflow:"hidden",boxShadow:"0 12px 36px rgba(27,43,107,0.15)"}}>
          {board.map((row,r)=>row.map((piece,c)=>{
            const isDark=(r+c)%2===1,isSel=selected&&selected[0]===r&&selected[1]===c,isLeg=legalMoves.some(([mr,mc])=>mr===r&&mc===c),isLM=isLastMove(r,c);
            return(
              <div key={`${r}-${c}`} onClick={()=>handleClick(r,c)} style={{width:42,height:42,background:isSel?"#FFCE78":isLM?"#FFE9A0":isDark?"#3A5BD9":"#EEF1FB",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",cursor:turn==="w"&&!gameOver?"pointer":"default",transition:"background 0.15s ease"}}>
                {isLeg&&!piece&&<div style={{width:13,height:13,borderRadius:"50%",background:"rgba(255,107,26,0.5)",animation:"popIn 0.2s ease"}}/>}
                {isLeg&&piece&&<div style={{position:"absolute",inset:2,border:"3px solid rgba(255,107,26,0.75)",borderRadius:7,animation:"popIn 0.2s ease"}}/>}
                {piece&&<span style={{fontSize:26,color:piece[0]==="w"?"#fff":"#1C1C1E",textShadow:piece[0]==="w"?"0 1px 3px rgba(0,0,0,0.3)":"none",userSelect:"none"}}>{PIECE_GLYPH[piece]}</span>}
              </div>
            );
          }))}
        </div>
      </div>
      <div style={{padding:"8px 16px",display:"flex",justifyContent:"center"}}>
        <button onClick={()=>{setBoard(initialBoard());setTurn("w");setSelected(null);setLegalMoves([]);setStatus("Sıra sende");setGameOver(false);setLastMove(null);}} style={{background:"#fff",border:"1.5px solid #ECEEF5",borderRadius:12,padding:"10px 22px",fontWeight:700,fontSize:13.5,color:"#1B2B6B",cursor:"pointer"}}>Yeniden başlat</button>
      </div>
    </div>
  );
}

/* =========================================================================
   SUDOKU
   ========================================================================= */
function shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function generateSudoku9(){
  const grid=Array.from({length:9},()=>Array(9).fill(0));
  const isV=(g,r,c,v)=>{for(let i=0;i<9;i++)if(g[r][i]===v||g[i][c]===v)return false;const br=Math.floor(r/3)*3,bc=Math.floor(c/3)*3;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(g[br+i][bc+j]===v)return false;return true};
  const fill=(pos)=>{if(pos===81)return true;const r=Math.floor(pos/9),c=pos%9;if(grid[r][c]!==0)return fill(pos+1);for(const v of shuffle([1,2,3,4,5,6,7,8,9])){if(isV(grid,r,c,v)){grid[r][c]=v;if(fill(pos+1))return true;grid[r][c]=0}}return false};
  fill(0);
  const solution=grid.map(row=>row.slice()),puzzle=grid.map(row=>row.slice());
  let toRemove=45;
  for(const idx of shuffle(Array.from({length:81},(_,i)=>i))){if(toRemove<=0)break;const r=Math.floor(idx/9),c=idx%9;if(puzzle[r][c]!==0){puzzle[r][c]=0;toRemove--}}
  return{puzzle,solution};
}

function SudokuGame({ onWin, onExit }) {
  const [data,setData]=useState(()=>generateSudoku9());
  const [grid,setGrid]=useState(()=>data.puzzle.map(r=>r.slice()));
  const [given]=useState(()=>data.puzzle.map(r=>r.map(v=>v!==0)));
  const [selected,setSelected]=useState(null);
  const [errors,setErrors]=useState(new Set());
  const [solved,setSolved]=useState(false);
  const [seconds,setSeconds]=useState(0);
  const [recentCell,setRecentCell]=useState(null);
  useEffect(()=>{if(solved)return;const t=setInterval(()=>setSeconds(s=>s+1),1000);return()=>clearInterval(t)},[solved]);
  const newGame=()=>{const d=generateSudoku9();setData(d);setGrid(d.puzzle.map(r=>r.slice()));setSelected(null);setErrors(new Set());setSolved(false);setSeconds(0);setRecentCell(null)};
  function handleNum(v){
    if(!selected||solved)return;
    const[r,c]=selected;if(given[r][c])return;
    const ng=grid.map(row=>row.slice());ng[r][c]=v;setGrid(ng);setRecentCell(`${r}-${c}`);setTimeout(()=>setRecentCell(null),350);
    const ne=new Set();for(let rr=0;rr<9;rr++)for(let cc=0;cc<9;cc++){const val=ng[rr][cc];if(val&&val!==data.solution[rr][cc])ne.add(`${rr}-${cc}`)}
    setErrors(ne);
    if(ng.every(row=>row.every(x=>x!==0))&&ne.size===0){setSolved(true);onWin()}
  }
  const mins=String(Math.floor(seconds/60)).padStart(2,"0"),secs=String(seconds%60).padStart(2,"0");
  return(
    <div style={{minHeight:"100vh",background:"#F7F9FF",paddingBottom:40,fontFamily:"Inter,sans-serif"}}>
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"16px 16px 10px",background:"#fff",borderBottom:"1px solid #ECEEF5",position:"sticky",top:0,zIndex:5}}>
        <button onClick={onExit} style={{background:"none",border:"none",padding:4,cursor:"pointer"}}><IconBack/></button>
        <div style={{fontWeight:800,fontSize:17,color:"#1C1C1E",flex:1}}>Sudoku</div>
        <div style={{display:"flex",alignItems:"center",gap:5,background:"linear-gradient(135deg,#E8EFFF,#D5E0FF)",padding:"5px 11px",borderRadius:10}}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#3B82F6" strokeWidth="2"/><path d="M12 7v5l3 3" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round"/></svg>
          <span style={{fontWeight:700,fontSize:13,color:"#2563EB"}}>{mins}:{secs}</span>
        </div>
      </div>
      {solved&&<div style={{margin:"14px 16px 0",background:"linear-gradient(135deg,#E8F8EE,#D0F0DD)",border:"1px solid #BFEDD0",borderRadius:16,padding:"13px 16px",textAlign:"center",animation:"popIn 0.5s cubic-bezier(.34,1.56,.64,1)"}}><div style={{fontWeight:800,color:"#1A9D63",fontSize:15}}>🎉 Tebrikler, çözdün!</div></div>}
      <div style={{display:"flex",justifyContent:"center",padding:"16px 12px 6px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(9,1fr)",width:342,height:342,borderRadius:14,overflow:"hidden",border:"2px solid #3B82F6",boxShadow:"0 10px 30px rgba(59,130,246,0.18)"}}>
          {grid.map((row,r)=>row.map((val,c)=>{
            const isSel=selected&&selected[0]===r&&selected[1]===c,isErr=errors.has(`${r}-${c}`),isGiven=given[r][c],isRecent=recentCell===`${r}-${c}`;
            const sameReg=selected&&(selected[0]===r||selected[1]===c||(Math.floor(selected[0]/3)===Math.floor(r/3)&&Math.floor(selected[1]/3)===Math.floor(c/3)));
            const sameNum=selected&&val&&val===grid[selected[0]][selected[1]]&&val!==0;
            return(
              <div key={`${r}-${c}`} onClick={()=>!solved&&setSelected([r,c])} style={{width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15.5,fontWeight:isGiven?800:600,color:isErr?"#FF3B30":isGiven?"#1C1C1E":"#2563EB",background:isSel?"#BFDBFE":sameNum?"#DBEAFE":sameReg?"#EEF4FF":"#fff",borderRight:(c+1)%3===0&&c!==8?"2px solid #3B82F6":"1px solid #E5EAF7",borderBottom:(r+1)%3===0&&r!==8?"2px solid #3B82F6":"1px solid #E5EAF7",cursor:solved?"default":"pointer",transition:"background 0.15s ease",animation:isRecent?"popIn 0.25s cubic-bezier(.34,1.56,.64,1)":"none"}}>{val!==0?val:""}</div>
            );
          }))}
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"center",gap:6,padding:"14px 16px 6px",flexWrap:"wrap",maxWidth:360,margin:"0 auto"}}>
        {[1,2,3,4,5,6,7,8,9].map(n=>(
          <button key={n} className="num-btn" onClick={()=>handleNum(n)} style={{width:33,height:33,borderRadius:10,border:"1.5px solid #DBEAFE",background:"#fff",fontWeight:700,fontSize:15,color:"#2563EB",cursor:"pointer"}}>{n}</button>
        ))}
        <button className="num-btn" onClick={()=>{if(!selected||given[selected[0]][selected[1]])return;const ng=grid.map(r=>r.slice());ng[selected[0]][selected[1]]=0;setGrid(ng);const ne=new Set(errors);ne.delete(`${selected[0]}-${selected[1]}`);setErrors(ne)}} style={{width:33,height:33,borderRadius:10,border:"1.5px solid #DBEAFE",background:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}><IconClose/></button>
      </div>
      <div style={{padding:"10px 16px",display:"flex",justifyContent:"center"}}>
        <button onClick={newGame} style={{background:"#fff",border:"1.5px solid #DBEAFE",borderRadius:12,padding:"10px 20px",fontWeight:700,fontSize:13.5,color:"#2563EB",cursor:"pointer"}}>Yeni oyun</button>
      </div>
    </div>
  );
}

/* =========================================================================
   QUIZ
   ========================================================================= */
const QUIZ_BANK=[
  {q:"Türkiye'nin başkenti neresidir?",options:["İstanbul","Ankara","İzmir","Bursa"],a:1,cat:"Coğrafya"},
  {q:"Dünyanın en büyük okyanusu hangisidir?",options:["Atlas Okyanusu","Hint Okyanusu","Pasifik Okyanusu","Arktik Okyanusu"],a:2,cat:"Coğrafya"},
  {q:"İlk Türkiye Cumhurbaşkanı kimdir?",options:["İsmet İnönü","Mustafa Kemal Atatürk","Celal Bayar","Fevzi Çakmak"],a:1,cat:"Tarih"},
  {q:"Suyun kimyasal formülü nedir?",options:["CO2","O2","H2O","NaCl"],a:2,cat:"Bilim"},
  {q:"Bir üçgenin iç açıları toplamı kaç derecedir?",options:["90","180","270","360"],a:1,cat:"Matematik"},
  {q:"Mona Lisa tablosunu kim yapmıştır?",options:["Picasso","Van Gogh","Leonardo da Vinci","Rembrandt"],a:2,cat:"Sanat"},
  {q:"Güneş sistemindeki en büyük gezegen hangisidir?",options:["Dünya","Mars","Jüpiter","Satürn"],a:2,cat:"Bilim"},
  {q:"İstanbul Boğazı hangi iki denizi birbirine bağlar?",options:["Akdeniz-Ege","Karadeniz-Marmara","Ege-Marmara","Karadeniz-Akdeniz"],a:1,cat:"Coğrafya"},
  {q:"Bir insanın vücudundaki en büyük organ hangisidir?",options:["Karaciğer","Beyin","Deri","Akciğer"],a:2,cat:"Bilim"},
  {q:"Osmanlı İmparatorluğu hangi yıl kurulmuştur?",options:["1299","1453","1071","1923"],a:0,cat:"Tarih"},
  {q:"Dünyada en çok konuşulan dil hangisidir?",options:["İngilizce","İspanyolca","Mandarin Çincesi","Hintçe"],a:2,cat:"Genel"},
];

function QuizGame({ onWin, onExit }) {
  const [order]=useState(()=>shuffle(QUIZ_BANK).slice(0,6));
  const [idx,setIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [finished,setFinished]=useState(false);
  const [showPop,setShowPop]=useState(false);
  const [floats,setFloats]=useState([]);
  const current=order[idx];

  function choose(i){
    if(sel!==null)return;
    setSel(i);const correct=i===current.a;
    if(correct){setScore(s=>s+1);setShowPop(true);const f={id:Date.now(),x:`${35+Math.random()*30}%`,y:"40%",amount:10};setFloats(fs=>[...fs,f]);setTimeout(()=>{setShowPop(false);setFloats(fs=>fs.filter(x=>x.id!==f.id))},900);}
    setTimeout(()=>{if(idx+1<order.length){setIdx(x=>x+1);setSel(null);}else{setFinished(true);if(score+(correct?1:0)>=3)onWin(score+(correct?1:0));}},700);
  }

  if(finished){const finalScore=score;return(
    <div style={{minHeight:"100vh",background:"#FAF6FF",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24,fontFamily:"Inter,sans-serif"}}>
      <div style={{width:100,height:100,borderRadius:"50%",background:"linear-gradient(135deg,#C16BE0,#8A2BD9)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20,animation:"spinIn 0.7s cubic-bezier(.34,1.56,.64,1)",boxShadow:"0 12px 36px rgba(138,43,217,0.35)"}}><span style={{fontSize:26,fontWeight:900,color:"#fff"}}>{finalScore}/{order.length}</span></div>
      <div style={{fontWeight:800,fontSize:20,color:"#1C1C1E",marginBottom:6}}>{finalScore>=3?"Harika gidiyorsun! 🎉":"Bir dahaki sefere!"}</div>
      <div style={{fontSize:13.5,color:"#9A9AA2",marginBottom:28,textAlign:"center"}}>{order.length} sorudan {finalScore} tanesini doğru bildin.</div>
      <button onClick={onExit} style={{background:"linear-gradient(135deg,#C16BE0,#8A2BD9)",border:"none",borderRadius:16,padding:"14px 32px",color:"#fff",fontWeight:800,fontSize:15,cursor:"pointer",boxShadow:"0 8px 24px rgba(138,43,217,0.35)"}}>Bitir</button>
    </div>
  );}

  return(
    <div style={{minHeight:"100vh",background:"#FAF6FF",paddingBottom:40,fontFamily:"Inter,sans-serif",position:"relative"}}>
      {floats.map(f=><FloatingCoin key={f.id} x={f.x} y={f.y} amount={f.amount} onDone={()=>setFloats(fs=>fs.filter(x=>x.id!==f.id))}/>)}
      {showPop&&(<div style={{position:"fixed",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none",zIndex:8000}}><div style={{fontSize:64,animation:"correctPop 0.5s cubic-bezier(.34,1.56,.64,1)"}}>✓</div><div style={{position:"absolute",width:120,height:120,borderRadius:"50%",border:"4px solid rgba(52,201,126,0.6)",animation:"pulseRing 0.6s ease forwards"}}/></div>)}
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"16px 16px 10px",background:"#fff",borderBottom:"1px solid #F1E9FF",position:"sticky",top:0,zIndex:5}}>
        <button onClick={onExit} style={{background:"none",border:"none",padding:4,cursor:"pointer"}}><IconBack/></button>
        <div style={{fontWeight:800,fontSize:17,color:"#1C1C1E",flex:1}}>Genel Kültür</div>
        <div style={{fontSize:13,fontWeight:800,color:"#8A2BD9",background:"#F3E9FF",padding:"5px 11px",borderRadius:10}}>{idx+1}/{order.length}</div>
      </div>
      <div style={{padding:"8px 16px 0"}}><div style={{height:7,background:"#F1E9FF",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${(idx/order.length)*100}%`,background:"linear-gradient(90deg,#C16BE0,#8A2BD9)",borderRadius:4,transition:"width 0.4s cubic-bezier(.34,1.56,.64,1)"}}/></div></div>
      <div style={{padding:"22px 20px 0",animation:"slideUp 0.35s ease",animationFillMode:"both"}} key={idx}>
        <div style={{fontSize:11.5,fontWeight:800,color:"#8A2BD9",textTransform:"uppercase",letterSpacing:1,marginBottom:8,display:"inline-block",background:"#F3E9FF",padding:"3px 10px",borderRadius:8}}>{current.cat}</div>
        <div style={{fontSize:19,fontWeight:800,color:"#1C1C1E",lineHeight:1.4,marginBottom:22}}>{current.q}</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {current.options.map((opt,i)=>{
            const isCorrect=sel!==null&&i===current.a,isWrong=sel===i&&i!==current.a;
            return(
              <button key={i} className="opt-btn" onClick={()=>choose(i)} disabled={sel!==null} style={{textAlign:"left",padding:"14px 16px",borderRadius:16,border:`2px solid ${isCorrect?"#BFEDD0":isWrong?"#FFC7C7":"#EDE5FF"}`,background:isCorrect?"linear-gradient(135deg,#E8F8EE,#D0F0E0)":isWrong?"linear-gradient(135deg,#FFEAEA,#FFD5D5)":"#fff",color:isCorrect?"#1A9D63":isWrong?"#FF3B30":"#1C1C1E",fontSize:14.5,fontWeight:600,cursor:sel===null?"pointer":"default",display:"flex",justifyContent:"space-between",alignItems:"center",transform:isCorrect?"scale(1.02)":isWrong?"scale(0.98)":"scale(1)",transition:"all 0.2s cubic-bezier(.34,1.56,.64,1)",boxShadow:isCorrect?"0 4px 16px rgba(26,157,99,0.2)":isWrong?"0 2px 8px rgba(255,59,48,0.15)":"0 1px 3px rgba(0,0,0,0.04)"}}>
                {opt}
                {isCorrect&&<div style={{width:22,height:22,borderRadius:"50%",background:"#1A9D63",display:"flex",alignItems:"center",justifyContent:"center",animation:"correctPop 0.4s cubic-bezier(.34,1.56,.64,1)",flexShrink:0}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5.5 5.5L20 6.5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg></div>}
                {isWrong&&<div style={{width:22,height:22,borderRadius:"50%",background:"#FF3B30",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg></div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   GAMES HUB
   ========================================================================= */
function GamesScreen({ onPlay }) {
  const games=[
    {key:"chess",title:"Satranç",subtitle:"Bota karşı oyna, gerçek kurallar",emoji:"♟",reward:25,bg:"linear-gradient(135deg,#FFF1E6,#FFE4CC)",glow:"#FF6B1A",accent:"#FF6B1A"},
    {key:"sudoku",title:"Sudoku",subtitle:"9×9 klasik bulmaca",emoji:"🔢",reward:15,bg:"linear-gradient(135deg,#EBF2FF,#D6E6FF)",glow:"#3B82F6",accent:"#2563EB"},
    {key:"quiz",title:"Genel Kültür",subtitle:"6 soruluk hızlı tur",emoji:"🧠",reward:10,bg:"linear-gradient(135deg,#F3E9FF,#E8D5FF)",glow:"#9353F0",accent:"#8A2BD9"},
  ];
  return(
    <div style={{paddingBottom:90,fontFamily:"Inter,sans-serif"}}>
      <div style={{padding:"20px 20px 6px"}}>
        <div style={{fontSize:24,fontWeight:900,color:"#1C1C1E",letterSpacing:-0.5}}>Oyunlar</div>
        <div style={{fontSize:13,color:"#9A9AA2",marginTop:2,fontWeight:500}}>Oyna · Kazan · Jeton biriktir</div>
      </div>
      <div style={{padding:"12px 20px",display:"flex",flexDirection:"column",gap:14}}>
        {games.map((g,gi)=>(
          <button key={g.key} className="game-card" onClick={()=>onPlay(g.key)} style={{display:"flex",alignItems:"center",gap:16,background:"#fff",borderRadius:22,padding:"18px 16px",border:"1.5px solid #F0F0F2",textAlign:"left",cursor:"pointer",boxShadow:`0 6px 20px ${g.glow}18`,animation:`slideUp 0.4s ${gi*0.08}s cubic-bezier(.34,1.56,.64,1) both`}}>
            <div style={{width:60,height:60,borderRadius:18,background:g.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0,boxShadow:`0 4px 12px ${g.glow}25`}}>{g.emoji}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:800,fontSize:17,color:"#1C1C1E",letterSpacing:-0.2}}>{g.title}</div>
              <div style={{fontSize:12.5,color:"#9A9AA2",marginTop:2,fontWeight:500}}>{g.subtitle}</div>
              <div style={{display:"flex",alignItems:"center",gap:5,marginTop:8}}>
                <CoinIcon size={15}/>
                <span style={{fontSize:12.5,fontWeight:700,color:g.accent}}>+{g.reward} jeton kazanma şansı</span>
              </div>
            </div>
            <div style={{width:32,height:32,borderRadius:10,background:g.bg,display:"flex",alignItems:"center",justifyContent:"center"}}><IconChevron/></div>
          </button>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   MESSAGES  —  completely redesigned
   ========================================================================= */
const BOT_REPLIES = [
  "Süper, devam edelim! 🔥",
  "Haklısın bence de 😄",
  "Ben de tam onu düşünüyordum!",
  "Bugün oyun oynamaya vaktin oldu mu?",
  "Harika haber! 🎉",
  "Anladım, teşekkürler 🙏",
  "Bunu konuşalım biraz 🤔",
  "Yarın tekrar yazarım 👋",
];

const QUICK_REPLIES = ["👍 Tamam!", "Şimdi değil 😅", "Harika!", "Biraz sonra"];

function TypingIndicator({ color }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "4px 0" }}>
      <div style={{ width: 30, height: 30, borderRadius: "50%", background: `${color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color, flexShrink: 0 }}>
        {/* avatar dot */}
      </div>
      <div style={{ background: "#F0F0F5", borderRadius: 20, borderBottomLeftRadius: 5, padding: "12px 16px", display: "flex", gap: 5 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "#B0B0BC", animation: `typing 1.1s ${i * 0.18}s ease infinite` }} />
        ))}
      </div>
    </div>
  );
}

function ChatBubble({ msg, prevFrom, nextFrom, chatColor }) {
  const isMe = msg.from === "me";
  const [reacted, setReacted] = useState(null);
  const [showReactions, setShowReactions] = useState(false);

  const roundTop = isMe
    ? prevFrom === "me" ? 20 : 20
    : prevFrom === "them" ? 20 : 20;
  const roundBottom = isMe
    ? nextFrom === "me" ? 6 : 20
    : nextFrom === "them" ? 6 : 20;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isMe ? "flex-end" : "flex-start",
        marginBottom: nextFrom === msg.from ? 2 : 8,
        animation: isMe ? "slideInRight 0.28s cubic-bezier(.34,1.56,.64,1)" : "slideInLeft 0.28s cubic-bezier(.34,1.56,.64,1)",
        animationFillMode: "both",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", gap: 7, flexDirection: isMe ? "row-reverse" : "row" }}>
        {/* Avatar — show only on last in a run */}
        {!isMe && (
          <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: nextFrom === "them" ? "transparent" : `${chatColor}22`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 10, fontWeight: 800, color: chatColor, flexShrink: 0,
            visibility: nextFrom === "them" ? "hidden" : "visible",
          }}>
            {nextFrom === "them" ? "" : "A"}
          </div>
        )}

        <div style={{ position: "relative" }}>
          {/* Bubble */}
          <div
            onDoubleClick={() => setShowReactions(v => !v)}
            style={{
              maxWidth: 240,
              padding: "10px 14px",
              borderRadius: 20,
              borderTopRightRadius: isMe ? (prevFrom === "me" ? 6 : 20) : 20,
              borderBottomRightRadius: isMe ? roundBottom : 20,
              borderTopLeftRadius: isMe ? 20 : (prevFrom === "them" ? 6 : 20),
              borderBottomLeftRadius: isMe ? 20 : roundBottom,
              background: isMe
                ? "linear-gradient(135deg,#5B7FFF 0%,#3A5BD9 100%)"
                : "#F0F0F5",
              color: isMe ? "#fff" : "#1C1C1E",
              fontSize: 14.5, lineHeight: 1.45, fontWeight: 500,
              boxShadow: isMe
                ? "0 4px 16px rgba(58,91,217,0.28)"
                : "0 1px 4px rgba(0,0,0,0.06)",
              cursor: "default",
              userSelect: "none",
            }}
          >
            {msg.text}
          </div>

          {/* Reaction badge */}
          {reacted && (
            <div style={{
              position: "absolute", bottom: -10, right: isMe ? 4 : "auto", left: isMe ? "auto" : 4,
              background: "#fff", borderRadius: 12, padding: "2px 7px",
              fontSize: 13, boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
              animation: "reactionPop 0.35s cubic-bezier(.34,1.56,.64,1)",
            }}>
              {reacted}
            </div>
          )}

          {/* Reaction picker */}
          {showReactions && (
            <div style={{
              position: "absolute", bottom: 40, [isMe ? "right" : "left"]: 0,
              background: "#fff", borderRadius: 24, padding: "8px 12px",
              display: "flex", gap: 10, boxShadow: "0 8px 28px rgba(0,0,0,0.14)",
              animation: "popIn 0.22s cubic-bezier(.34,1.56,.64,1)", zIndex: 10,
            }}>
              {["❤️","😂","😮","😢","👍","🔥"].map(e => (
                <button key={e} onClick={() => { setReacted(reacted === e ? null : e); setShowReactions(false); }} style={{ fontSize: 20, background: "none", border: "none", cursor: "pointer", padding: 2, lineHeight: 1, transform: reacted === e ? "scale(1.3)" : "scale(1)", transition: "transform 0.15s" }}>{e}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Timestamp on last msg in run */}
      {nextFrom !== msg.from && (
        <div style={{ fontSize: 10.5, color: "#B8B8C0", marginTop: 3, marginRight: isMe ? 2 : 0, marginLeft: isMe ? 0 : 36, fontWeight: 500 }}>
          {isMe ? "✓✓" : ""} {msg.time || "az önce"}
        </div>
      )}
    </div>
  );
}

function MessagesScreen({ chats, setChats, openChatId, setOpenChatId }) {
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const openChat = chats.find(c => c.id === openChatId);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [openChat?.messages?.length, isTyping]);

  function send(text) {
    const t = (text || draft).trim();
    if (!t || !openChatId) return;
    setDraft("");
    const time = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    setChats(prev => prev.map(c => c.id !== openChatId ? c : { ...c, messages: [...c.messages, { from: "me", text: t, time }], lastMsg: t, unread: 0 }));
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply = BOT_REPLIES[Math.floor(Math.random() * BOT_REPLIES.length)];
      const rt = new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
      setChats(prev => prev.map(c => c.id !== openChatId ? c : { ...c, messages: [...c.messages, { from: "them", text: reply, time: rt }], lastMsg: reply }));
    }, 1000 + Math.random() * 700);
  }

  /* ── CHAT DETAIL ── */
  if (openChat) {
    return (
      <div style={{ minHeight: "100vh", background: "#F8F8FC", fontFamily: "Inter,sans-serif", display: "flex", flexDirection: "column" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px 12px", background: "rgba(255,255,255,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,0,0,0.05)", position: "sticky", top: 0, zIndex: 10 }}>
          <button onClick={() => setOpenChatId(null)} style={{ background: "none", border: "none", padding: 4, cursor: "pointer", display: "flex" }}><IconBack /></button>

          {/* Avatar with ring */}
          <div style={{ position: "relative" }}>
            <div style={{ width: 42, height: 42, borderRadius: "50%", background: `linear-gradient(135deg, ${openChat.color}88, ${openChat.color})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "#fff", boxShadow: `0 2px 10px ${openChat.color}44` }}>
              {openChat.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
            </div>
            <div style={{ position: "absolute", bottom: 1, right: 1, width: 11, height: 11, borderRadius: "50%", background: "#34D068", border: "2.5px solid #fff" }} />
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 15.5, color: "#1C1C1E", letterSpacing: -0.2 }}>{openChat.name}</div>
            <div style={{ fontSize: 11, color: isTyping ? "#5B7FFF" : "#34D068", fontWeight: 600 }}>{isTyping ? "yazıyor..." : "çevrimiçi"}</div>
          </div>

          {/* Call / video buttons */}
          <div style={{ display: "flex", gap: 8 }}>
            {["📞", "📹"].map(icon => (
              <button key={icon} style={{ width: 34, height: 34, borderRadius: "50%", background: "#F2F2F8", border: "none", cursor: "pointer", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} style={{ flex: 1, padding: "14px 14px 0", display: "flex", flexDirection: "column", overflowY: "auto", minHeight: 0, maxHeight: "calc(100vh - 190px)" }}>
          {/* Date chip */}
          <div style={{ textAlign: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#B0B0BC", background: "#EBEBF2", padding: "3px 12px", borderRadius: 20 }}>Bugün</span>
          </div>

          {openChat.messages.map((m, i) => (
            <ChatBubble
              key={i}
              msg={m}
              prevFrom={i > 0 ? openChat.messages[i - 1].from : null}
              nextFrom={i < openChat.messages.length - 1 ? openChat.messages[i + 1].from : null}
              chatColor={openChat.color}
            />
          ))}
          {isTyping && <TypingIndicator color={openChat.color} />}
          <div style={{ height: 8 }} />
        </div>

        {/* Quick replies */}
        <div style={{ padding: "8px 14px 0", display: "flex", gap: 7, overflowX: "auto" }}>
          {QUICK_REPLIES.map(qr => (
            <button key={qr} onClick={() => send(qr)} style={{ whiteSpace: "nowrap", padding: "6px 13px", borderRadius: 999, border: "1.5px solid #E0E0EC", background: "#fff", fontSize: 12.5, fontWeight: 600, color: "#5B7FFF", cursor: "pointer", transition: "all 0.15s", flexShrink: 0 }}
              onMouseDown={e => e.currentTarget.style.transform = "scale(0.94)"}
              onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
            >{qr}</button>
          ))}
        </div>

        {/* Input bar */}
        <div style={{ padding: "8px 14px 30px", display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.97)", backdropFilter: "blur(20px)" }}>
          {/* emoji */}
          <button style={{ fontSize: 22, background: "none", border: "none", cursor: "pointer", lineHeight: 1, flexShrink: 0 }}>😊</button>

          <div style={{ flex: 1, background: "#F0F0F8", borderRadius: 24, padding: "0 16px", display: "flex", alignItems: "center", border: "1.5px solid transparent", transition: "border 0.2s" }}
            onFocus={() => { }} >
            <input
              ref={inputRef}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") send(); }}
              placeholder="Bir mesaj yaz..."
              style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: 14.5, color: "#1C1C1E", padding: "12px 0", fontFamily: "Inter,sans-serif", fontWeight: 500 }}
            />
          </div>

          {/* Send / mic toggle */}
          <button className="send-btn" onClick={() => send()} style={{
            width: 42, height: 42, borderRadius: "50%", border: "none", cursor: "pointer",
            background: draft.trim() ? "linear-gradient(135deg,#5B7FFF,#3A5BD9)" : "#EBEBF5",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            boxShadow: draft.trim() ? "0 4px 14px rgba(58,91,217,0.38)" : "none",
            transition: "all 0.2s cubic-bezier(.34,1.56,.64,1)",
          }}>
            {draft.trim()
              ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 12l16-7-7 16-2.5-6.5L4 12Z" stroke="#fff" strokeWidth="1.9" strokeLinejoin="round" fill="rgba(255,255,255,0.22)" /></svg>
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="9" y="2" width="6" height="12" rx="3" fill="#B0B0C8" /><path d="M5 11a7 7 0 0 0 14 0" stroke="#B0B0C8" strokeWidth="1.8" strokeLinecap="round" /><path d="M12 18v3" stroke="#B0B0C8" strokeWidth="1.8" strokeLinecap="round" /></svg>
            }
          </button>
        </div>
      </div>
    );
  }

  /* ── CHAT LIST ── */
  return (
    <div style={{ paddingBottom: 90, fontFamily: "Inter,sans-serif" }}>
      <div style={{ padding: "20px 20px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 900, color: "#1C1C1E", letterSpacing: -0.5 }}>Mesajlar</div>
        <button style={{ width: 34, height: 34, borderRadius: "50%", background: "#F2F2F8", border: "none", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>✏️</button>
      </div>

      {/* Search bar */}
      <div style={{ padding: "0 20px 14px" }}>
        <div style={{ background: "#F2F2F8", borderRadius: 14, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="#B0B0BC" strokeWidth="2" /><path d="M16.5 16.5L21 21" stroke="#B0B0BC" strokeWidth="2" strokeLinecap="round" /></svg>
          <span style={{ fontSize: 14, color: "#B0B0BC", fontWeight: 500 }}>Ara...</span>
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        <div style={{ background: "#fff", borderRadius: 22, border: "1.5px solid #F0F0F5", overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.05)" }}>
          {chats.map((c, i) => (
            <div key={c.id} className="chat-row" onClick={() => { setOpenChatId(c.id); setChats(prev => prev.map(x => x.id === c.id ? { ...x, unread: 0 } : x)); }} style={{ display: "flex", alignItems: "center", gap: 13, padding: "14px 16px", borderBottom: i < chats.length - 1 ? "1px solid #F3F3F7" : "none", cursor: "pointer" }}>
              <div style={{ position: "relative", flexShrink: 0 }}>
                <div style={{ width: 50, height: 50, borderRadius: "50%", background: `linear-gradient(135deg,${c.color}55,${c.color})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "#fff" }}>
                  {c.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                </div>
                <div style={{ position: "absolute", bottom: 2, right: 2, width: 11, height: 11, borderRadius: "50%", background: "#34D068", border: "2.5px solid #fff" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontWeight: 700, fontSize: 15, color: "#1C1C1E" }}>{c.name}</span>
                  <span style={{ fontSize: 11.5, color: "#C0C0C8", fontWeight: 500 }}>{c.time}</span>
                </div>
                <div style={{ fontSize: 13, color: c.unread ? "#4A4A55" : "#A8A8B5", fontWeight: c.unread ? 600 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.lastMsg}</div>
              </div>
              {c.unread > 0 && <div style={{ minWidth: 20, height: 20, borderRadius: 10, background: "linear-gradient(135deg,#5B7FFF,#3A5BD9)", color: "#fff", fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 6px", boxShadow: "0 2px 8px rgba(58,91,217,0.35)", animation: "popIn 0.3s ease" }}>{c.unread}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   HOME
   ========================================================================= */
function HomeScreen({ coins, name, chats, onPlay, onOpenChat, dailyProgress, coinPulse }) {
  const games = [
    { key: "chess", emoji: "♟", title: "Satranç", subtitle: "Stratejini test et", reward: 25, bg: "linear-gradient(135deg,#FFF1E6,#FFE4CC)", accent: "#FF6B1A" },
    { key: "sudoku", emoji: "🔢", title: "Sudoku", subtitle: "Zihnini çalıştır", reward: 15, bg: "linear-gradient(135deg,#EBF2FF,#D6E6FF)", accent: "#2563EB" },
    { key: "quiz", emoji: "🧠", title: "Genel Kültür", subtitle: "Günün soruları", reward: 10, bg: "linear-gradient(135deg,#F3E9FF,#E8D5FF)", accent: "#8A2BD9" },
  ];
  return (
    <div style={{ paddingBottom: 90, fontFamily: "Inter,sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 20px 8px" }}>
        <div>
          <div style={{ fontSize: 13, color: "#9A9AA2", fontWeight: 500 }}>Merhaba 👋</div>
          <div style={{ fontSize: 25, fontWeight: 900, color: "#1C1C1E", letterSpacing: -0.5, lineHeight: 1.1 }}>{name}</div>
        </div>
        <CoinBadge amount={coins} animate={coinPulse} />
      </div>

      <div style={{ padding: "12px 20px 0" }}>
        <div style={{ borderRadius: 20, padding: "16px 18px", background: "linear-gradient(120deg,#FF8A3D,#FF5500)", backgroundSize: "200% 200%", animation: "gradientShift 4s ease infinite", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 8px 24px rgba(255,107,26,0.3)" }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 11.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 4 }}>Günlük görev</div>
            <div style={{ color: "#fff", fontSize: 15, fontWeight: 800, marginBottom: 8 }}>3 oyun oyna, 50 jeton kazan</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[0, 1, 2].map(i => (<div key={i} style={{ width: 28, height: 6, borderRadius: 3, background: i < dailyProgress ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.3)", transition: "background 0.4s ease" }} />))}
            </div>
          </div>
          <div style={{ fontSize: 28 }}>🎯</div>
        </div>
      </div>

      <div style={{ padding: "20px 20px 6px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#8E8E93", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 13 }}>Mini oyunlar</div>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 4 }}>
          {games.map((g, gi) => (
            <button key={g.key} className="game-card" onClick={() => onPlay(g.key)} style={{ minWidth: 148, background: "#fff", borderRadius: 22, padding: "16px 14px", border: "1.5px solid #F0F0F2", flexShrink: 0, textAlign: "left", cursor: "pointer", boxShadow: "0 6px 18px rgba(0,0,0,0.06)", animation: `slideUp 0.4s ${gi * 0.07}s ease both` }}>
              <div style={{ width: 48, height: 48, borderRadius: 16, background: g.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12, fontSize: 24 }}>{g.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: 15.5, color: "#1C1C1E" }}>{g.title}</div>
              <div style={{ fontSize: 12, color: "#9A9AA2", marginTop: 2, marginBottom: 10, fontWeight: 500 }}>{g.subtitle}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <CoinIcon size={15} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: g.accent }}>+{g.reward}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 20px 0" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#8E8E93", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 13 }}>Son Mesajlar</div>
        <div style={{ background: "#fff", borderRadius: 22, border: "1.5px solid #F0F0F2", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
          {chats.slice(0, 3).map((c, i) => (
            <div key={c.id} className="chat-row" onClick={() => onOpenChat(c.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", borderBottom: i < 2 ? "1px solid #F2F4F7" : "none", cursor: "pointer" }}>
              <div style={{ position: "relative", flexShrink: 0 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${c.color}55,${c.color})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "#fff" }}>
                  {c.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                </div>
                <div style={{ position: "absolute", bottom: 1, right: 1, width: 10, height: 10, borderRadius: "50%", background: "#34D068", border: "2px solid #fff" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "#1C1C1E" }}>{c.name}</span>
                  <span style={{ fontSize: 11, color: "#C0C0C8" }}>{c.time}</span>
                </div>
                <div style={{ fontSize: 12.5, color: c.unread ? "#3A3A45" : "#A8A8B5", fontWeight: c.unread ? 600 : 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.lastMsg}</div>
              </div>
              {c.unread > 0 && <div style={{ minWidth: 19, height: 19, borderRadius: 10, background: "linear-gradient(135deg,#5B7FFF,#3A5BD9)", color: "#fff", fontSize: 10.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px" }}>{c.unread}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PROFILE
   ========================================================================= */
function ProfileScreen({ coins, name, setName, stats }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const level = Math.floor(coins / 200) + 1, xp = coins % 200, pct = (xp / 200) * 100;
  return (
    <div style={{ paddingBottom: 90, fontFamily: "Inter,sans-serif" }}>
      <div style={{ padding: "20px 20px 0" }}><div style={{ fontSize: 20, fontWeight: 900, color: "#1C1C1E" }}>Profil</div></div>
      <div style={{ margin: "16px 20px 0", borderRadius: 24, background: "linear-gradient(135deg,#FF9950,#FF6B1A)", padding: "24px 20px", textAlign: "center", boxShadow: "0 12px 32px rgba(255,107,26,0.28)" }}>
        <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", border: "3px solid rgba(255,255,255,0.5)", fontSize: 26, fontWeight: 900, color: "#fff" }}>
          {name.split(" ").map(w => w[0]).join("").slice(0, 2)}
        </div>
        {editing ? (
          <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
            <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { if (draft.trim()) setName(draft.trim()); setEditing(false); } }} autoFocus style={{ fontSize: 16, fontWeight: 800, color: "#1C1C1E", border: "none", borderRadius: 10, padding: "6px 12px", outline: "none", textAlign: "center" }} />
            <button onClick={() => { if (draft.trim()) setName(draft.trim()); setEditing(false); }} style={{ background: "rgba(255,255,255,0.3)", border: "none", borderRadius: 10, width: 32, height: 32, cursor: "pointer", color: "#fff", fontSize: 16 }}>✓</button>
          </div>
        ) : (
          <button onClick={() => { setDraft(name); setEditing(true); }} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, margin: "0 auto", padding: 0 }}>
            <span style={{ fontWeight: 900, fontSize: 20, color: "#fff" }}>{name}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", fontWeight: 600, background: "rgba(255,255,255,0.2)", padding: "2px 8px", borderRadius: 6 }}>Düzenle</span>
          </button>
        )}
        <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.8)", marginTop: 4, fontWeight: 600 }}>Seviye {level}</div>
        <div style={{ marginTop: 14 }}>
          <div style={{ height: 7, background: "rgba(255,255,255,0.25)", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${pct}%`, background: "rgba(255,255,255,0.9)", borderRadius: 4, transition: "width 0.6s cubic-bezier(.34,1.56,.64,1)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>{xp} XP</span>
            <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>200 XP</span>
          </div>
        </div>
      </div>
      <div style={{ margin: "14px 20px 0", display: "flex", justifyContent: "center" }}><CoinBadge amount={coins} /></div>
      <div style={{ padding: "18px 20px 0" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#8E8E93", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10 }}>İstatistikler</div>
        <div style={{ background: "#fff", borderRadius: 22, border: "1.5px solid #F0F0F2", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
          {[{ label: "Satranç", value: `${stats.chess.wins}G · ${stats.chess.losses}M`, emoji: "♟", color: "#FF6B1A" }, { label: "Sudoku", value: `${stats.sudoku.solved} çözüm`, emoji: "🔢", color: "#2563EB" }, { label: "Genel Kültür", value: `${stats.quiz.played} oyun · ${stats.quiz.correct} doğru`, emoji: "🧠", color: "#8A2BD9" }].map((s, i, arr) => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 13, padding: "14px 16px", borderBottom: i < arr.length - 1 ? "1px solid #F2F4F7" : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: 13, background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{s.emoji}</div>
              <div style={{ flex: 1, fontWeight: 700, fontSize: 14.5, color: "#1C1C1E" }}>{s.label}</div>
              <div style={{ fontSize: 13, color: "#9A9AA2", fontWeight: 600 }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   APP SHELL
   ========================================================================= */
const INITIAL_CHATS = [
  { id: 1, name: "Ada Yılmaz", color: "#5B7FFF", time: "12:04", unread: 2, lastMsg: "Satranç oynayalım mı?", messages: [{ from: "them", text: "Selam! Müsait misin?" }, { from: "me", text: "Selam, evet müsaitim" }, { from: "them", text: "Satranç oynayalım mı?" }] },
  { id: 2, name: "Mert Kaya", color: "#FF6B1A", time: "11:40", unread: 0, lastMsg: "Sudoku rekorunu kırdım 🔥", messages: [{ from: "them", text: "Sudoku rekorunu kırdım, 2:14 🔥" }, { from: "me", text: "Cidden mi, harika!" }] },
  { id: 3, name: "Kültür Kulübü", color: "#9353F0", time: "09:15", unread: 5, lastMsg: "Bugünkü soru hazır 🧠", messages: [{ from: "them", text: "Bugünkü soru hazır, gel cevapla 🧠" }, { from: "them", text: "Coğrafya kategorisi bu sefer" }] },
];

export default function App() {
  injectStyles();
  const [tab, setTab] = useState("home");
  const [coins, setCoins] = useState(1240);
  const [name, setName] = useState("Elreiy");
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [openChatId, setOpenChatId] = useState(null);
  const [activeGame, setActiveGame] = useState(null);
  const [coinPulse, setCoinPulse] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [coinRain, setCoinRain] = useState(false);
  const [dailyProgress, setDailyProgress] = useState(0);
  const [tabAnim, setTabAnim] = useState(null);
  const [stats, setStats] = useState({ chess: { wins: 0, losses: 0 }, sudoku: { solved: 0 }, quiz: { played: 0, correct: 0 } });

  const earnCoins = useCallback((amount, message) => {
    setCoins(c => c + amount);
    setCoinPulse(true); setTimeout(() => setCoinPulse(false), 600);
    setCoinRain(true);
    setToast({ show: true, message: message || `+${amount} jeton kazandın!` });
    setTimeout(() => setToast({ show: false, message: "" }), 2400);
    setDailyProgress(d => Math.min(d + 1, 3));
  }, []);

  function changeTab(key) {
    setActiveGame(null);
    if (key !== "messages") setOpenChatId(null);
    setTabAnim(key); setTimeout(() => setTabAnim(null), 400);
    setTab(key);
  }

  const tabs = [
    { key: "home", Icon: IconHome },
    { key: "messages", Icon: IconChat },
    { key: "play", Icon: IconPlay },
    { key: "profile", Icon: IconProfile },
  ];

  const unreadTotal = chats.reduce((s, c) => s + c.unread, 0);

  return (
    <div style={{ maxWidth: 390, margin: "0 auto", minHeight: "100vh", background: "#FAFAFA", fontFamily: "Inter,-apple-system,sans-serif", position: "relative", overflow: "hidden" }}>
      <Toast show={toast.show} message={toast.message} />
      <CoinRain active={coinRain} onDone={() => setCoinRain(false)} />

      {activeGame === "chess" && <ChessGame onWin={() => { setStats(s => ({ ...s, chess: { ...s.chess, wins: s.chess.wins + 1 } })); earnCoins(25, "Satranç kazandın! +25 jeton ♟"); setActiveGame(null); }} onExit={() => setActiveGame(null)} />}
      {activeGame === "sudoku" && <SudokuGame onWin={() => { setStats(s => ({ ...s, sudoku: { solved: s.sudoku.solved + 1 } })); earnCoins(15, "Sudoku çözüldü! +15 jeton 🔢"); setActiveGame(null); }} onExit={() => setActiveGame(null)} />}
      {activeGame === "quiz" && <QuizGame onWin={score => { setStats(s => ({ ...s, quiz: { played: s.quiz.played + 1, correct: s.quiz.correct + score } })); earnCoins(10, "Quiz tamamlandı! +10 jeton 🧠"); }} onExit={() => setActiveGame(null)} />}

      {!activeGame && (
        <>
          <div style={{ animation: "fadeIn 0.28s ease" }}>
            {tab === "home" && <HomeScreen coins={coins} name={name} chats={chats} onPlay={k => setActiveGame(k)} onOpenChat={id => { setTab("messages"); setOpenChatId(id); setChats(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c)); }} dailyProgress={dailyProgress} coinPulse={coinPulse} />}
            {tab === "messages" && <MessagesScreen chats={chats} setChats={setChats} openChatId={openChatId} setOpenChatId={setOpenChatId} />}
            {tab === "play" && <GamesScreen onPlay={k => setActiveGame(k)} />}
            {tab === "profile" && <ProfileScreen coins={coins} name={name} setName={setName} stats={stats} />}
          </div>

          {/* NAV BAR — icons only, no labels */}
          <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 390, background: "rgba(255,255,255,0.88)", backdropFilter: "blur(28px)", borderTop: "1px solid rgba(0,0,0,0.055)", display: "flex", padding: "12px 16px 28px", zIndex: 100 }}>
            {tabs.map(({ key, Icon }) => (
              <button key={key} className="nav-btn" onClick={() => changeTab(key)} style={{ flex: 1, background: "none", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: "4px 0", animation: tabAnim === key ? "tabPop 0.35s cubic-bezier(.34,1.56,.64,1)" : "none" }}>
                <div style={{ position: "relative", width: 50, height: 36, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, background: tab === key ? "#F2F2F5" : "transparent", transition: "background 0.2s ease" }}>
                  <Icon active={tab === key} />
                  {/* active dot */}
                  {tab === key && <div style={{ position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: "50%", background: "linear-gradient(135deg,#5B7FFF,#3A5BD9)", animation: "popIn 0.3s ease" }} />}
                  {key === "messages" && unreadTotal > 0 && (
                    <div style={{ position: "absolute", top: 2, right: 4, minWidth: 16, height: 16, borderRadius: 8, background: "linear-gradient(135deg,#FF6B1A,#FF4500)", color: "#fff", fontSize: 9.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px", border: "1.5px solid rgba(255,255,255,0.85)", animation: "popIn 0.3s ease" }}>{unreadTotal}</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
