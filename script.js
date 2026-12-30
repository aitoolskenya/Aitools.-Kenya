const search = document.querySelector('#search');
const cards = [...document.querySelectorAll('.tool-card')];
const filters = [...document.querySelectorAll('.filter')];
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');
let category = 'All';
function update(){
  const q = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card=>{
    const matchCategory = category === 'All' || card.dataset.category === category;
    const matchText = (card.dataset.search + ' ' + card.innerText).toLowerCase().includes(q);
    const show = matchCategory && matchText;
    card.hidden = !show;
    if(show) visible++;
  });
  count.textContent = `${visible} ${visible === 1 ? 'tool' : 'tools'}`;
  empty.hidden = visible !== 0;
}
search.addEventListener('input', update);
filters.forEach(button=>button.addEventListener('click',()=>{
  category = button.dataset.category;
  filters.forEach(b=>b.classList.toggle('active', b===button));
  update();
}));
