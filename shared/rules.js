/* Reglas de dominio compartidas por navegador y servidor. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.GatoRules=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function fresh(score){return {board:Array(9).fill(''),turn:'X',winner:'',ready:true,score:score||{X:0,O:0,D:0}}}
function win(b){return lines.find(l=>b[l[0]]&&l.every(i=>b[i]===b[l[0]]))}

function result(board){const line=win(board);return line?board[line[0]]:board.every(Boolean)?'D':''}
function play(state,index){if(!Number.isInteger(index)||index<0||index>8||state.board[index]||state.winner)return false;state.board[index]=state.turn;state.winner=result(state.board);if(state.winner)state.score[state.winner]++;else state.turn=state.turn==='X'?'O':'X';return true}
return {lines,fresh,win,result,play};
});
