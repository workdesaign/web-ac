const nomor = "6285969032695"; // GANTI NOMOR WA

function orderWA(product) {
  const text = `Halo, saya mau pesan ${product}`;
  window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(text)}`);
}

function sendForm(e) {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;
  const layanan = document.getElementById("layanan").value;

  const text = `Halo, saya ${nama}
Alamat: ${alamat}
Layanan: ${layanan}`;

  window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(text)}`);
}

// ANIMASI SCROLL
const fades = document.querySelectorAll('.fade');
window.addEventListener('scroll', () => {
  fades.forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});
