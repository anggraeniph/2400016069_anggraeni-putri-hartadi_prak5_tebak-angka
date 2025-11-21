const inputTebak = document.getElementById('inputTebak');
const btnTebak = document.getElementById('btnTebak');
const hasil = document.getElementById('hasil');
const btnMulaiLagi = document.getElementById('btnMulaiLagi');

let angkaRahasia;
let gameBerjalan = true;

function mulaiPermainan() {
  angkaRahasia = Math.floor(Math.random() * 10) + 1;
  hasil.textContent = '';
  inputTebak.value = '';
  inputTebak.disabled = false;
  btnTebak.disabled = false;
  btnMulaiLagi.style.display = 'none';
  gameBerjalan = true;
}

btnTebak.addEventListener('click', function() {
  if (!gameBerjalan) return;
  const tebakan = Number(inputTebak.value);

  if (!tebakan || tebakan < 1 || tebakan > 10) {
    hasil.textContent = 'Masukkan angka antara 1 sampai 10!';
    return;
  }

  if (tebakan === angkaRahasia) {
    hasil.textContent = 'Selamat! Tebakan kamu benar 🎉';
    inputTebak.disabled = true;
    btnTebak.disabled = true;
    btnMulaiLagi.style.display = 'inline-block';
    gameBerjalan = false;
  } else if (tebakan < angkaRahasia) {
    hasil.textContent = 'Terlalu kecil, coba angka yang lebih besar.';
  } else {
    hasil.textContent = 'Terlalu besar, coba angka yang lebih kecil.';
  }
});

btnMulaiLagi.addEventListener('click', mulaiPermainan);

// Mulai game saat halaman dibuka
mulaiPermainan();