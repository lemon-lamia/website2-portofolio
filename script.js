const tombolTema = document.getElementById('tombol-tema');
const body = document.body;

if (localStorage.getItem('tema-portofolio') === 'gelap') {
    body.classList.add('dark-mode');
    tombolTema.textContent = 'Mode Terang';
}

tombolTema.addEventListener('click', function() {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        tombolTema.textContent = 'Mode Terang';
        localStorage.setItem('tema-portofolio', 'gelap');
    } else {
        tombolTema.textContent = 'Mode Gelap';
        localStorage.setItem('tema-portofolio', 'terang');
    }
});

const tombolHamburger = document.getElementById('tombol-hamburger');
const navMenu = document.getElementById('nav-menu');

tombolHamburger.addEventListener('click', function() {
    navMenu.classList.toggle('buka');
});

const semuaLinkNav = document.querySelectorAll('.nav-menu a');
semuaLinkNav.forEach(function(link) {
    link.addEventListener('click', function() {
        navMenu.classList.remove('buka');
    });
});

const tombolFilter = document.querySelectorAll('.tombol-filter');
const kartuProyek = document.querySelectorAll('.kartu-proyek');

tombolFilter.forEach(function(tombol) {
    tombol.addEventListener('click', function() {
        tombolFilter.forEach(t => t.classList.remove('aktif'));
        tombol.classList.add('aktif');

        const kategoriDipilih = tombol.getAttribute('data-filter');

        kartuProyek.forEach(function(kartu) {
            const kategoriKartu = kartu.getAttribute('data-kategori');

            if (kategoriDipilih === 'semua' || kategoriDipilih === kategoriKartu) {
                kartu.classList.remove('sembunyi');
            } else {
                kartu.classList.add('sembunyi');
            }
        });
    });
});

const formKontak = document.getElementById('form-kontak');
const statusKirim = document.getElementById('status-kirim');

formKontak.addEventListener('submit', function(event) {
    event.preventDefault();

    const namaPengirim = document.getElementById('nama').value.trim();

    statusKirim.textContent = `Terima kasih, ${namaPengirim}! Pesan Anda telah berhasil dicatat.`;

    formKontak.reset();

    setTimeout(function() {
        statusKirim.textContent = '';
    }, 5000);
});