/* Contenido y controles del tutorial. */
(function(root){'use strict';const $=id=>document.getElementById(id);
const lessons=[
{title:'1. El objetivo',text:'Gana quien consiga tres símbolos iguales en fila: horizontal, vertical o diagonal.',board:['X','X','X','','O','','O','',''],highlight:[0,1,2],answer:null},
{title:'2. Tu turno',text:'Cada jugador ocupa una casilla vacía por turno. Eres X: toca el centro para practicar.',board:['','','O','','','','','',''],answer:4,feedback:'¡Bien! El centro conecta cuatro posibles líneas.'},
{title:'3. Completa la línea',text:'Tienes dos X en la primera fila. Toca la casilla que te dará la victoria.',board:['X','X','','O','O','','','',''],answer:2,feedback:'¡Victoria! Conseguiste tres X seguidas.'},
{title:'4. Bloquea al rival',text:'La computadora tiene dos O en la primera columna. Coloca X para evitar que gane.',board:['O','X','','O','','X','','',''],answer:6,feedback:'¡Perfecto! Bloqueaste su línea.'},
{title:'5. Empate y modalidades',text:'Si se llenan las nueve casillas sin una línea ganadora, hay empate. En modo computadora se alterna quién empieza; en local comparten dispositivo y en línea usan un código de sala.',board:['X','O','X','X','O','O','O','X','X'],answer:null}
];let lesson=0,solved=false;
function showLesson(){const l=lessons[lesson];solved=l.answer===null;$('lesson-count').textContent='PASO '+(lesson+1)+' / '+lessons.length;$('lesson-title').textContent=l.title;$('lesson-text').textContent=l.text;$('lesson-feedback').textContent='';$('prev').disabled=lesson===0;$('next').textContent=lesson===lessons.length-1?'Finalizar ✓':'Siguiente →';$('next').disabled=!solved;$('demo').innerHTML='';l.board.forEach((v,i)=>{const b=document.createElement('button');b.className='demo-cell '+v.toLowerCase()+((l.highlight||[]).includes(i)?' demo-win':'');b.textContent=v;b.setAttribute('aria-label','Casilla '+(i+1)+(v?' '+v:' vacía'));b.disabled=!!v||solved;b.onclick=()=>{if(solved)return;if(i!==l.answer){$('lesson-feedback').textContent='Inténtalo otra vez. Observa las líneas del tablero.';return}solved=true;b.textContent='X';b.classList.add('x','demo-win');$('lesson-feedback').textContent=l.feedback;$('next').disabled=false;Array.from($('demo').children).forEach(x=>x.disabled=true)};$('demo').append(b)})}

root.GatoTutorial={start(){lesson=0;showLesson()},bind(onExit){$('prev').onclick=()=>{if(lesson>0){lesson--;showLesson()}};$('next').onclick=()=>{if(!solved)return;if(lesson===lessons.length-1)onExit();else{lesson++;showLesson()}}}};
})(window);
