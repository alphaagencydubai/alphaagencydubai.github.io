'use strict';
const questions = Array.from(document.querySelectorAll('fieldset'));
const notes = Array.from(document.querySelectorAll('#note li'));
const drawings = Array.from(document.querySelectorAll('[data-plan]'));
const figureLabel = document.getElementById('shape');
function updateBrief(){
  for (const [i,group] of questions.entries()) {
    const chosen = group.querySelector('input:checked');
    notes[i].textContent = chosen.dataset.phrase;
    if(i === 1){
      drawings.forEach(d => {d.hidden = d.dataset.plan !== chosen.value;});
      figureLabel.textContent = chosen.nextElementSibling.textContent;
    }
  }
}
questions.forEach(g=>g.addEventListener('change',updateBrief));
window.addEventListener('pageshow',updateBrief);
updateBrief();
const printControl = document.querySelector('#print');
printControl.addEventListener('click',()=>window.print());
printControl.hidden = false;
document.querySelector('#questions').hidden = false;
