// add.js — simple addition form behavior
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('add-form');
  const num1 = document.getElementById('num1');
  const num2 = document.getElementById('num2');
  const resultEl = document.getElementById('result');
  const clearBtn = document.getElementById('clear');

  function showResult(value){
    resultEl.classList.remove('error');
    resultEl.textContent = `Result: ${value}`;
  }

  function showError(msg){
    resultEl.classList.add('error');
    resultEl.textContent = msg;
  }

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const a = num1.value.trim();
    const b = num2.value.trim();
    if(a === '' || b === ''){ showError('Please enter both numbers'); return; }
    const x = Number(a);
    const y = Number(b);
    if(Number.isNaN(x) || Number.isNaN(y)){ showError('Invalid number'); return; }

    // handle integers vs floats cleanly
    const sum = x + y;
    // if sum is an integer, show without decimal point
    const display = Number.isInteger(sum) ? sum : parseFloat(sum.toFixed(6)).toString();
    showResult(display);
  });

  clearBtn.addEventListener('click', ()=>{
    num1.value = '';
    num2.value = '';
    resultEl.textContent = '';
    resultEl.classList.remove('error');
    num1.focus();
  });
});
