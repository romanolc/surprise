import { useEffect, useState } from 'react';
import { story } from './data/story';

const notes = story.investigationNotes;
const connectionLines = story.connectionLines;

function WebArt({ connected = false, complete = false, className = '' }) {
  const cx=260, cy=190, count=16;
  const rays=Array.from({length:count},(_,i)=>{const a=i*Math.PI*2/count;return <line key={`ray-${i}`} x1={cx} y1={cy} x2={cx+248*Math.cos(a)} y2={cy+178*Math.sin(a)}/>});
  const arcs=[30,54,82,112,145,179,214].map((r,k)=>{const pts=Array.from({length:count},(_,i)=>{const a=i*Math.PI*2/count;return [cx+r*1.15*Math.cos(a),cy+r*.82*Math.sin(a)]});const d=pts.map((p,i)=>{const q=pts[(i+1)%count],mx=(p[0]+q[0])/2+(cx-(p[0]+q[0])/2)*.11,my=(p[1]+q[1])/2+(cy-(p[1]+q[1])/2)*.11;return `${i?'Q':'M'} ${mx} ${my} ${q[0]} ${q[1]}`}).join(' ');return <path key={`arc-${k}`} d={d}/>});
  return <svg className={`spider-web ${className}`} viewBox="0 0 520 380" aria-hidden="true"><g className="web-ink">{rays}{arcs}</g><path className={`web-connection ${connected?'is-connected':''}`} d="M102 110 Q260 70 417 267"/><circle className="web-origin" cx="102" cy="110" r="5"/><circle className={`web-destination ${connected?'is-connected':''}`} cx="417" cy="267" r="5"/>{complete&&<g className="web-heart"><path d="M260 303 C239 282 174 244 180 207 C186 169 230 175 260 211 C290 175 334 169 340 207 C346 244 281 282 260 303Z"/><path d="M260 298 L260 209 M202 216 L318 216 M217 244 L303 244 M238 272 L282 272"/></g>}</svg>
}
function City(){return <><div className="city-haze"/><div className="city-far"/><div className="city-mid"/><div className="city-near"/><div className="city-lights"/><div className="city-roof"/></>}
const chapterNames=['THE FIRST ENCOUNTER','OPERATION: FIGURE HER OUT','THE WEB','SCIENTIFIC EVIDENCE','THE FINAL CONNECTION','CLASSIFIED FILE'];
function App(){
 const [phase,setPhase]=useState(()=>Math.min(5,Math.max(0,Number(localStorage.getItem('threadline-phase')||0))));
 const [unlocked,setUnlocked]=useState(()=>Math.min(5,Math.max(0,Number(localStorage.getItem('threadline-unlocked')||0))));
 const [transitioning,setTransitioning]=useState(false),[introStep,setIntroStep]=useState(0),[selectedClues,setSelectedClues]=useState([]),[webNodes,setWebNodes]=useState([]),[variables,setVariables]=useState([]),[threads,setThreads]=useState([]),[letterStep,setLetterStep]=useState(0),[playing,setPlaying]=useState(false);
 useEffect(()=>{localStorage.setItem('threadline-phase',String(phase));localStorage.setItem('threadline-unlocked',String(unlocked))},[phase,unlocked]);
 const nextPhase=()=>{const next=Math.min(5,phase+1);setTransitioning(true);window.setTimeout(()=>{setPhase(next);setUnlocked(v=>Math.max(v,next));setTransitioning(false);window.scrollTo({top:0,behavior:'instant'})},650)};
 const previousPhase=()=>{if(phase>0&&!transitioning){setTransitioning(true);window.setTimeout(()=>{setPhase(v=>v-1);setTransitioning(false)},500)}};
 const [error,setError]=useState(false),[connected,setConnected]=useState(false);
 const toggleMusic=async()=>{const audio=document.querySelector('#final-song');if(!audio)return;if(playing){audio.pause();setPlaying(false)}else{try{await audio.play();setPlaying(true)}catch{setPlaying(false)}}};
 const revealClue=(i)=>setSelectedClues(v=>v.includes(i)?v:[...v,i]);
 const chooseWebNode=(i)=>setWebNodes(v=>{if(v.includes(i))return v;const next=[...v,i];if(next.length===2)setConnected(true);return next});
 const chooseThread=(i)=>setThreads(v=>{if(v.includes(i))return v;const next=[...v,i];if(next.length===6)setConnected(true);return next});
 const closeStory=()=>{localStorage.removeItem('threadline-phase');localStorage.removeItem('threadline-unlocked');window.scrollTo({top:0,behavior:'smooth'});window.location.reload()};
 return <main className={`comic-world phase-${phase} ${playing?'music-on':''}`}>
  <City/><div className="comic-grain"/><div className="background-web"><WebArt connected={phase>=2} complete={phase>=4}/></div>
  <header className="comic-top"><a className="comic-brand" href="#" onClick={e=>{e.preventDefault();if(phase>0)previousPhase()}} aria-label="Voltar capítulo"><span className="brand-spider">✳</span> THREADLINE</a><div className="chapter-counter"><span>0{phase+1}</span> / 06 <small>{chapterNames[phase]}</small></div></header>
  <div className={`page-turn ${transitioning?'turning':''}`} aria-hidden="true"><span>THWIP!</span></div>
  <section className={`chapter-screen ${transitioning?'scene-out':'scene-in'}`} key={phase} aria-live="polite">
   {phase===0&&<div className="encounter-scene">
    <div className="scene-stamp">SPIDER MISSION <i>·</i> ISSUE 01</div><div className="comic-panels">
     <article className="comic-panel city-panel"><span className="panel-number">01</span><div className="panel-cityline"/><p>uma cidade acordada<br/>e alguém sem coragem.</p><b className="sfx small-sfx">SHHH</b></article>
     <article className="comic-panel narration-panel"><span className="panel-number">02</span><div className="caption-box">Existia uma pessoa que falava demais para uma amiga em comum.</div><p>O assunto? Estava apaixonado por alguém…</p><span className="web-corner"/></article>
     <article className={`comic-panel message-panel ${introStep>=1?'message-open':''}`}><span className="panel-number">03</span><div className="phone"><span className="phone-speaker"/><span className="sender">VOCÊ · agora</span>{introStep>=1?<div className="incoming-message">“tá apaixonado em quem??”</div>:<div className="message-locked">nova mensagem <i>●</i></div>}</div><button className="panel-action" onClick={()=>setIntroStep(v=>Math.min(3,v+1))}>{introStep===0?'ABRIR MENSAGEM ↗':introStep===1?'RESPONDER?':'MISSÃO CONCLUÍDA ↗'}</button></article>
    </div>
    <div className="comic-aside"><span className="action-burst">THWIP!</span><p>{introStep===0?'Ela tomou a iniciativa.':introStep===1?'Confidence level: 12%.':'Chance de responder normalmente: 0%.'}</p>{introStep>=2&&<div className="speech-bubble">E foi assim que começou.<br/><em>Você teve mais atitude que eu.</em></div>}</div>
    {introStep>=2&&<button className="next-button" onClick={nextPhase}>VIRAR A PÁGINA <span>→</span></button>}
   </div>}
   {phase===1&&<div className="investigation-scene">
    <div className="scene-stamp">CASE FILE 02 <i>·</i> OPERATION: FIGURE HER OUT</div><h1 className="scene-title">A cidade guarda<br/><em>alguns segredos.</em></h1><p className="scene-deck">Um quadro de investigação. Dados coletados por um observador nada suspeito.</p>
    <div className="case-board"><svg className="red-string" viewBox="0 0 650 360" preserveAspectRatio="none"><path d="M80 85 C170 200 210 75 310 163 S485 282 575 95"/><path d="M95 285 Q250 180 310 163 T575 95"/></svg>{notes.map(([title,text],i)=><button key={title} className={`case-note note-${i} ${selectedClues.includes(i)?'case-open':''}`} onClick={()=>revealClue(i)}><span className="note-type">{selectedClues.includes(i)?'ANOTAÇÃO REVELADA':'ARQUIVO · 0'+(i+1)}</span><b>{selectedClues.includes(i)?text:['foto borrada','relatório confidencial','registro suspeito','post-it urgente','bilhete amassado','análise de campo'][i]}</b><i className="pin"/></button>)}<div className="case-stamp">CONFIDENCIAL<br/>N.Y.P.D.?</div></div>
    {selectedClues.length>=3&&<div className="case-result"><span>CONCLUSÃO DA INVESTIGAÇÃO</span><strong>She is dangerous.</strong><em>She makes me way too happy.</em></div>}
    {selectedClues.length>=3&&<button className="next-button" onClick={nextPhase}>FECHAR ARQUIVO <span>→</span></button>}
   </div>}
   {phase===2&&<div className="web-scene">
    <div className="scene-stamp">ISSUE 03 <i>·</i> THE WEB</div><h1 className="scene-title">Duas pontas.<br/><em>Uma mesma teia.</em></h1><p className="scene-deck">Tem encontro que parece acaso. Até que a gente percebe quantos fios já estavam ali.</p>
    <div className={`web-stage ${webNodes.length?'web-started':''} ${webNodes.length===2?'web-complete':''}`}><WebArt connected={webNodes.length===2}/><button className={`web-person you ${webNodes.includes(0)?'lit':''}`} onClick={()=>chooseWebNode(0)} disabled={webNodes.includes(0)}><span>VOCÊ</span><i/></button><button className={`web-person me ${webNodes.includes(1)?'lit':''}`} onClick={()=>chooseWebNode(1)} disabled={webNodes.includes(1)}><span>EU</span><i/></button>{webNodes.length===0&&<span className="web-prompt">dois caminhos, ainda separados</span>}</div>
    {webNodes.length===2&&<div className="web-reveals"><p>Você sabia que eu gosto do seu sorriso?</p><p>Conversar com você melhora meu dia.</p><p>Provavelmente penso em você mais do que deveria.</p><span>THREAD CONNECTED.</span></div>}
    {webNodes.length===2&&<button className="next-button" onClick={nextPhase}>SEGUIR O FIO <span>→</span></button>}
   </div>}
   {phase===3&&<div className="science-scene">
    <div className="scene-stamp">LAB NOTES <i>·</i> SCIENTIFIC EVIDENCE</div><h1 className="scene-title">Tentei resolver<br/><em>uma equação.</em></h1><p className="scene-deck">Uma experiência controlada. Mais ou menos.</p>
    <div className="lab-sheet"><div className="tape tape-a"/><div className="lab-label">TESTE 04-B · SENTIMENTOS</div><p className="formula">if (she.smiles) feelings++;</p><p className="formula">if (she.smiles_again) feelings++;</p><p className="formula">if (she.is_cute) feelings++;</p><div className="variable-row">{['she.smiles','she.smiles_again','she.is_cute'].map((v,i)=><button className={`variable ${variables.includes(i)?'variable-on':''}`} key={v} onClick={()=>setVariables(cur=>{if(cur.includes(i))return cur;const n=[...cur,i];if(n.length===3)setError(true);return n})} disabled={variables.includes(i)}><span>{v}</span><b>{variables.includes(i)?'✓':'+'}</b></button>)}</div><div className="feelings-meter"><span>feelings = {variables.length}</span><i><b style={{width:`${variables.length*33.333}%`}}/></i></div>{error&&<div className="overflow pop"><b>ERROR: FEELINGS OVERFLOW</b><p>Conclusão científica: não faço ideia.</p><em>Mas aparentemente gosto muito de você.</em></div>}<WebArt className="lab-doodle"/></div>
    {error&&<button className="next-button" onClick={nextPhase}>ARQUIVAR RESULTADO <span>→</span></button>}
   </div>}
   {phase===4&&<div className="connection-scene">
    <div className="scene-stamp">ISSUE 05 <i>·</i> THE FINAL CONNECTION</div><h1 className="scene-title">No meio de tantas<br/><em>possibilidades…</em></h1><p className="scene-deck">Cada lembrança, mais um fio entre dois pontos desta cidade.</p>
    <div className={`memory-web ${threads.length?'has-threads':''} ${threads.length===6?'all-threads':''}`}><WebArt complete={connected} connected={connected}/>{connectionLines.map((text,i)=><button key={text} className={`memory-node mnode-${i} ${threads.includes(i)?'remembered':''}`} onClick={()=>chooseThread(i)} disabled={threads.includes(i)}><i/><span>{threads.includes(i)?text:['o começo','a mensagem','o sorriso','as conversas','as piadas','o que ainda vem'][i]}</span></button>)}{connected&&<div className="center-heart">♡</div>}</div>
    {connected&&<div className="final-caption pop">nossas histórias<br/><em>acabaram se encontrando.</em></div>}
    {connected&&<button className="next-button" onClick={nextPhase}>VIRAR A ÚLTIMA PÁGINA <span>→</span></button>}
   </div>}
   {phase===5&&<div className="classified-scene">
    <div className="scene-stamp">CLASSIFIED <i>·</i> FILE 06</div><div className="last-page"><div className="last-page-head">ACESSO RESTRITO <span>06</span></div><h1 className="scene-title">A última<br/><em>página.</em></h1>{letterStep===0?<><p className="scene-deck">O resto da história não cabe num arquivo.</p><button className="next-button" onClick={()=>setLetterStep(1)}>ABRIR CARTA <span>→</span></button></>:<div className="letter-reveal"><p>Eu comecei esse projeto querendo fazer uma coisa engraçada. Porque provavelmente você já percebeu que eu não sei ficar sério por muito tempo.</p>{letterStep>=2&&<p>Eu faço piada, te provoco, falo besteira, dou em cima de outras pessoas só para irritar.</p>}{letterStep>=3&&<><p>Mas existe uma coisa que eu não consigo transformar em piada.</p><strong>Eu realmente gosto de você.</strong></>}{letterStep>=4&&<p>Eu não sei exatamente onde isso vai dar. E talvez seja justamente isso que torne tudo tão legal. Gosto de estar descobrindo isso com você. Obrigado por ter mandado aquela mensagem. Você teve mais coragem que eu.</p>}{letterStep<4?<button className="next-button" onClick={()=>setLetterStep(v=>v+1)}>VIRAR A PÁGINA <span>→</span></button>:<div className="music-finale"><p>uma música que veio de você</p><button className="music-button" onClick={toggleMusic}><span>{playing?'Ⅱ':'♪'}</span><b>{playing?'PAUSAR':'MEDDLE ABOUT — CHASE ATLANTIC'}</b></button><audio id="final-song" src="/audio/meddle-about.mp3" onEnded={()=>setPlaying(false)}/><p className="last-line">O resto a gente descobre ao vivo.</p></div>}</div>}</div>
   </div>}
  </section>
  <div className="scene-controls">{phase>0&&<button className="back-button" onClick={previousPhase} disabled={transitioning}>← anterior</button>}<div className="chapter-dots">{chapterNames.map((name,i)=><button key={name} aria-label={`Ir para capítulo ${i+1}`} title={name} className={i===phase?'current':i<=unlocked?'available':'locked'} onClick={()=>{if(i<=unlocked&&i!==phase){setTransitioning(true);window.setTimeout(()=>{setPhase(i);setTransitioning(false)},500)}}} disabled={i>unlocked||transitioning}/>)}</div><span>{String(phase+1).padStart(2,'0')} / 06</span></div>
  <footer className="comic-footer"><span>UMA HISTÓRIA DE FIOS & CORAGEM</span><button onClick={closeStory}>RECOMEÇAR</button></footer>
 </main>
}
export default App;
