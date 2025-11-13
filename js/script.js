let prices = {
  regular: 1.45,
  plus: 1.65,
  diesel: 1.55,
};

function fmt(v){
  return `$${v.toFixed(2)}`;
}

function setPrices(newPrices){
  prices = Object.assign({}, prices, newPrices);
  document.getElementById('price-regular').textContent = fmt(prices.regular);
  document.getElementById('price-plus').textContent = fmt(prices.plus);
  document.getElementById('price-diesel').textContent = fmt(prices.diesel);
}

function initCalculator(){
  const form = document.getElementById('calc-form');
  const result = document.getElementById('calc-result');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fuel = document.getElementById('fuel').value;
    const liters = parseFloat(document.getElementById('liters').value || '0');
    if(!liters || liters <= 0){
      result.textContent = 'Enter a number of liters.';
      return;
    }
    const cost = (prices[fuel] || 0) * liters;
    result.textContent = `${liters.toFixed(1)} L × ${fmt(prices[fuel])} = ${fmt(cost)}`;
  });
}

function initYear(){
  document.getElementById('year').textContent = new Date().getFullYear();
}

async function fetchPrices(){
  try{
    const res = await fetch('/data/prices.json', {cache: 'no-store'});
    if(!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    if(data && data.prices) {
      setPrices(data.prices);
      console.log('Prices loaded from', data.source || 'unknown');
    }
  }catch(err){
    console.warn('Could not load prices.json — using embedded prices', err);
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  fetchPrices();
  initCalculator();
  initYear();
  // auto-refresh prices every 60 seconds
  setInterval(fetchPrices, 60_000);
});
