(() => {
 const names = ['Na fila', 'Em produção', 'Concluído'];
 const ids = ['A01','A02'];
 const pills = ['etapa-1','etapa-2'].map(id => document.getElementById(id));
 const advance = document.getElementById('avancar');
 const reset = document.getElementById('reiniciar');
 const status = document.getElementById('estado-demo');
 const controls = document.getElementById('controles-demo');
 let stages = [0,1];
 function render(message) {
  pills.forEach((pill, i) => {
   const next = String(stages[i]);
   const changed = pill.dataset.step !== next;
   pill.textContent = names[stages[i]];
   pill.dataset.step = next;
   if (changed) {
    pill.classList.remove('changed');
    requestAnimationFrame(() => pill.classList.add('changed'));
   }
  });
  advance.disabled = stages.every(step => step === 2);
  status.textContent = message;
 }
 advance.addEventListener('click', () => {
  let i = stages.indexOf(1);
  if(i === -1) i = stages.indexOf(0);
  if(i === -1) return;
  stages[i]++;
  render('Pedido ' + ids[i] + ': ' + names[stages[i]].toLowerCase() + '.');
  if(advance.disabled) reset.focus();
 });
 reset.addEventListener('click', () => {
  stages = [0,1];
  render('Fila de exemplo reiniciada.');
  advance.focus();
 });
 controls.hidden = false;
 render('Avance um pedido para ver a mudança de status.');
})();
