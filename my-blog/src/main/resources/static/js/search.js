

// Data artikel (bisa ditambah sesuai kebutuhan)
const artikelData = {
    judul: "Welcome to Blog Post!",
    konten: `Di suatu masa, ada mimpi yang pernah kusebut dengan lantang. Bukan mimpi yang sederhana, bukan pula yang mudah dijangkau. Ia lahir dari kekaguman, dari sorak di lapangan, dari bayangan seseorang yang kulihat sebagai cahaya. Saat itu, aku percaya—atau setidaknya ingin percaya—bahwa mimpi bisa diperjuangkan hanya dengan kemauan.
    
    Namun waktu berjalan, dan keyakinan sering kali kalah oleh pemahaman. Bukan karena mimpi itu salah, melainkan karena aku mulai mengenal batas. Ada sesuatu yang sejak lama berjalan di sampingku, bukan sebagai musuh yang terlihat, tetapi sebagai bayangan yang selalu mengingatkan: tidak semua jalan aman untuk ditempuh.
    
    Bayangan itu pernah membuatku berhenti. Bukan sekali, bukan dua kali. Ia mengajarkanku untuk menahan napas, mengalah pada keadaan, dan menyimpan keinginan terlalu dalam hingga nyaris kulupa rasanya bermimpi.
    
    Setelah satu fase hidup berlalu, bayangan itu mereda. Tidak benar-benar pergi, hanya diam. Di saat itulah aku mulai mengisi hari dengan hal lain—dunia yang tenang, logis, dan penuh barisan kode.
    
    Kini aku berdiri di antara dua jalan, tanpa harus benar-benar memilih salah satunya. Satu jalan memberiku stabilitas, satu lagi memberiku alasan untuk tetap hidup dengan penuh rasa.`,
    tags: ["Hobbies", "Dream", "Sport", "Code", "Story", "Disease", "Badminton"],
    kategori: ["Dream", "Sport", "Code", "Story", "Disease", "Badminton"]
};

// Fungsi untuk mencari
function searchArtikel(keyword) {
    if (!keyword || keyword.trim() === "") {
        return {
            ditemukan: false,
            pesan: "Masukkan kata kunci pencarian terlebih dahulu."
        };
    }

    const kata = keyword.toLowerCase().trim();
    let hasil = [];

    // Cek di judul
    if (artikelData.judul.toLowerCase().includes(kata)) {
        hasil.push(`Ditemukan di <strong>Judul</strong>: "${artikelData.judul}"`);
    }

    // Cek di konten
    if (artikelData.konten.toLowerCase().includes(kata)) {
        // Hitung berapa kali kata muncul
        const regex = new RegExp(kata, 'gi');
        const jumlah = (artikelData.konten.match(regex) || []).length;
        hasil.push(`Ditemukan di <strong>Isi Artikel</strong> (${jumlah} kali)`);
    }

    // Cek di tags/kategori
    const tagsCocok = artikelData.tags.filter(tag => tag.toLowerCase().includes(kata));
    if (tagsCocok.length > 0) {
        hasil.push(`Ditemukan di <strong>Kategori</strong>: ${tagsCocok.join(', ')}`);
    }

    if (hasil.length > 0) {
        return {
            ditemukan: true,
            pesan: `🔍 Hasil pencarian untuk "${keyword}":<br> ${hasil.join('<br>')}`,
            keyword: keyword
        };
    } else {
        return {
            ditemukan: false,
            pesan: `😞 Maaf, tidak ada hasil untuk "${keyword}". Coba kata kunci lain!`
        };
    }
}

// Fungsi untuk scroll ke konten dan highlight
function scrollKeKonten() {
    const kontenSection = document.querySelector('article');
    if (kontenSection) {
        kontenSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Tambah efek highlight sementara
        kontenSection.style.transition = 'background-color 0.5s';
        kontenSection.style.backgroundColor = '#fff3cd';
        setTimeout(() => {
            kontenSection.style.backgroundColor = '';
        }, 1500);
    }
}

// Fungsi untuk menampilkan hasil pencarian
function tampilkanHasil(keyword) {
    const result = searchArtikel(keyword);
    const resultDiv = document.getElementById('searchResult');
    const resultText = document.getElementById('searchResultText');

    if (resultDiv && resultText) {
        resultText.innerHTML = result.pesan;
        resultDiv.style.display = 'block';

        // Jika ditemukan, scroll ke konten
        if (result.ditemukan) {
            scrollKeKonten();
        }

        // Auto hide setelah 5 detik
        setTimeout(() => {
            if (resultDiv.style.display === 'block') {
                resultDiv.style.display = 'none';
            }
        }, 5000);
    }
}

// Event listener saat halaman siap
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');

    if (!searchInput || !searchButton) return;

    // Search saat klik tombol
    searchButton.addEventListener('click', function() {
        const keyword = searchInput.value;
        tampilkanHasil(keyword);
    });

    // Search saat tekan Enter
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const keyword = searchInput.value;
            tampilkanHasil(keyword);
        }
    });
});