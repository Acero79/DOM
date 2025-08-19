let colori = document.querySelector('.colori');
let gassetto = document.querySelector('grassetto');
let sparizione = document.querySelector('sparizione');
let h1 = document.querySelector('h1');
let button = document.getElementsByClassName('colori');
let paragrafi = document.querySelectorAll('p');

function generaColoreCasuale() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

colori.addEventListener('click', ()=>{
  paragrafi.forEach(paragrafo => {
    paragrafo.style.color = generaColoreCasuale();
  });
});

function Grassetto() {
  document.getElementById("p1").style.fontWeight = "bold";
  document.getElementById("p2").style.fontWeight = "bold";
  document.getElementById("p3").style.fontWeight = "bold";
}

let visibili = true;

    function toggleParagrafi() {
      let paragrafi = [document.getElementById('p1'), document.getElementById('p2'), document.getElementById('p3')];
      paragrafi.forEach(p => {
        p.style.display = visibili ? 'none' : 'block';
      });
      visibili = !visibili;}
