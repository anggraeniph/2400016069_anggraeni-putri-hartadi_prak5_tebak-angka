const kataKataElement = document.getElementById('kataKata');
const generateBtn = document.getElementById('generateBtn');

const kataKataList = [
  "Fokus kamu membuat sesuatu, coba melatih supaya aktif berani dan fokus. Optimis tugaskan selama mencapai sedikit lagi.",
  "Kesuksesan adalah hasil dari kerja keras, ketekunan, dan belajar dari kegagalan.",
  "Jangan takut untuk memulai dan mencoba, setiap langkah kecil membawa perubahan besar.",
  "Semangat dan konsistensi adalah kunci untuk membuka pintu kesuksesan.",
  "Hidup adalah perjalanan belajar, nikmati proses dan terus maju dengan penuh harapan."
];

generateBtn.addEventListener('click', () => {
  // Ambil kata-kata secara acak selain yang sedang tampil
  let currentText = kataKataElement.textContent;
  let newText = currentText;
  
  while(newText === currentText){
    const randomIndex = Math.floor(Math.random() * kataKataList.length);
    newText = kataKataList[randomIndex];
  }
  
  kataKataElement.textContent = newText;
});