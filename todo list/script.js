// To-Do List
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Masukkan tugas terlebih dahulu!');
    return;
  }

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = taskText;

  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.innerHTML = '&times;';

  deleteBtn.addEventListener('click', () => {
    taskList.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

// Kalkulator
const calcDisplay = document.getElementById('calcDisplay');
const buttons = document.querySelectorAll('.calc-buttons .btn');

let currentInput = '';
let lastInput = '';
let resultCalculated = false;

function updateDisplay(value) {
  calcDisplay.value = value;
}

function calculateExpression(expr) {
  // Ganti tanda koma jadi titik desimal
  expr = expr.replace(/,/g, '.');

  // Ganti tanda × dan ÷ dengan * dan /
  expr = expr.replace(/×/g, '*').replace(/÷/g, '/');

  try {
    // Evaluasi expression dengan Function untuk keamanan relatif
    let res = Function(`'use strict'; return (${expr})`)();
    if (typeof res === 'number' && !isNaN(res)) {
      // Tampilkan dengan koma sebagai pemisah desimal
      return res.toString().replace('.', ',');
    }
    return 'Error';
  } catch {
    return 'Error';
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const val = button.getAttribute('data-value');

    if (val === 'C') {
      currentInput = '';
      updateDisplay('');
      resultCalculated = false;
      return;
    }

    if (val === '=') {
      if (currentInput.trim() === '') return;
      const res = calculateExpression(currentInput);
      updateDisplay(res);
      currentInput = res.replace(',', '.'); // simpan dengan titik untuk operasi selanjutnya
      resultCalculated = true;
      return;
    }

    if (val === '+/-') {
      // toggle negatif / positif angka terakhir
      if (currentInput === '') return;
      let tokens = currentInput.split(/([+\-*/])/);
      let lastToken = tokens.pop().trim();

      if (lastToken.startsWith('-')) {
        lastToken = lastToken.slice(1);
      } else if (lastToken.length > 0) {
        lastToken = '-' + lastToken;
      }
      tokens.push(lastToken);
      currentInput = tokens.join('');
      updateDisplay(currentInput.replace(/\./g, ','));
      return;
    }

    if (val === '%') {
      // hitung persen dari angka terakhir
      if (currentInput === '') return;

      let tokens = currentInput.split(/([+\-*/])/);
      let lastToken = tokens.pop().trim();

      let num = parseFloat(lastToken.replace(',', '.'));
      if (!isNaN(num)) {
        num = num / 100;
        tokens.push(num.toString());
        currentInput = tokens.join('');
        updateDisplay(currentInput.replace(/\./g, ','));
      }
      return;
    }

    // Jika hasil sebelumnya sudah dihitung dan user input angka/operator baru
    if (resultCalculated) {
      if ('0123456789.'.includes(val)) {
        currentInput = val === '.' ? '0.' : val;
      } else {
        currentInput += val;
      }
      resultCalculated = false;
      updateDisplay(currentInput.replace(/\./g, ','));
      return;
    }

    // Tambahkan karakter input (ganti titik desimal menjadi koma pada display)
    if (val === '.') {
      // Cek apakah angka terakhir mengandung koma (tidak boleh lebih dari 1 koma)
      let tokens = currentInput.split(/([+\-*/])/);
      let lastToken = tokens[tokens.length - 1];
      if (lastToken.includes('.')) return; // sudah ada koma
      currentInput += '.';
    } else {
      currentInput += val;
    }

    updateDisplay(currentInput.replace(/\./g, ','));
  });
});