/* Estrategias de dificultad; no dependen de la interfaz. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./rules'));else root.GatoAI=factory(root.GatoRules)})(typeof globalThis!=='undefined'?globalThis:this,function(rules){
'use strict';const {lines,win}=rules;
function freeCells(b){return b.map((v,i)=>v?-1:i).filter(i=>i>=0)}
function randomMove(list){return list[Math.floor(Math.random()*list.length)]}
function simulate(b,i,symbol){const next=b.slice();next[i]=symbol;return next}
function winningMoves(b,symbol){return freeCells(b).filter(i=>win(simulate(b,i,symbol)))}
function minimax(b,turn,depth,limit){const w=win(b);if(w)return b[w[0]]==='O'?100-depth:depth-100;const empty=freeCells(b);if(!empty.length)return 0;if(depth>=limit){let score=0;for(const line of lines){const values=line.map(i=>b[i]);const o=values.filter(v=>v==='O').length,x=values.filter(v=>v==='X').length;if(!x)score+=o*o;if(!o)score-=x*x;}return score}const scores=empty.map(i=>minimax(simulate(b,i,turn),turn==='O'?'X':'O',depth+1,limit));return turn==='O'?Math.max(...scores):Math.min(...scores)}
function chooseBot(b,level='medium'){const empty=freeCells(b);if(!empty.length)return -1;if(level==='easy')return randomMove(empty);
const wins=winningMoves(b,'O');if(wins.length)return wins[0];
if(level==='medium'){const threats=winningMoves(b,'X');if(threats.length&&Math.random()<0.75)return threats[0];if(empty.includes(4)&&Math.random()<0.7)return 4;return randomMove(empty)}
const limit=level==='master'?9:3;const ranked=empty.map(i=>({i,score:minimax(simulate(b,i,'O'),'X',1,limit)}));const best=Math.max(...ranked.map(r=>r.score));return randomMove(ranked.filter(r=>r.score===best).map(r=>r.i))}

return {chooseBot,minimax,freeCells};
});
