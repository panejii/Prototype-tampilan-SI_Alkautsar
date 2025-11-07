// suffah-slider.js

let currentSlide = 0;
const suffahSection = document.querySelector('.suffah-section');

// Array URL gambar latar belakang Anda
const backgroundImages = [
    'url("gambar-fitur/infaq.jpg")',
    'url("gambar-fitur/kajian.jpg")',
    'url("gambar-fitur/kurban.jpg")'
];
// Ganti perhitungan totalSlides
const totalSlides = backgroundImages.length;

/**
 * Fungsi untuk menampilkan slide berdasarkan indeks
 * @param {number} n - Indeks slide berikutnya
 */
function showSlide(n) {
    // Logika untuk memastikan index tidak melebihi batas
    if (n >= totalSlides) {
        currentSlide = 0; // Kembali ke slide pertama
    } else if (n < 0) {
        currentSlide = totalSlides - 1; // Kembali ke slide terakhir
    } else {
        currentSlide = n;
    }

    // Memperbarui background image pada suffah-section
    suffahSection.style.backgroundImage = backgroundImages[currentSlide];
    suffahSection.style.backgroundSize = 'cover';
    suffahSection.style.backgroundPosition = 'center';
}

/**
 * Fungsi yang dipanggil saat tombol panah diklik
 * Dibuat global agar dapat diakses dari atribut onclick di HTML
 * @param {number} n - Nilai geser (+1 untuk maju, -1 untuk mundur)
 */
window.changeSlide = function(n) {
    showSlide(currentSlide + n);
}

// Inisialisasi slide pertama saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Pastikan suffahSection ditemukan sebelum memanggil showSlide
    if (suffahSection && backgroundImages.length > 0) {
        showSlide(0); 
    }
});