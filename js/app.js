const MATA_WANG = 'RM'; //Ringgit Malaysia

// 1. Senarai menu: setiap item ada nama dan harga
const senaraiMenu = [
    { nama: 'Nasi Lemak Biasa', harga: 3.00 },
    { nama: 'Mi Goreng', harga: 4.00 },
    { nama: 'Roti Canai', harga: 1.50 },
    { nama: 'Teh Ais', harga: 2.00 },
    { nama: 'Milo Ais', harga: 2.50 },
];

// 2. Papar tarikh hari ini dalam Bahasa Melayu
const hariIni = new Date().toLocaleDateString('ms-MY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});

document.querySelector('#tarikh').textContent = hariIni;

// 3. Paparkan senarai menu
const senarai = document.querySelector('#senarai-menu');

for (const item of senaraiMenu) {
    const li = document.createElement('li');
    li.className = 'kad-menu';

    const nama = document.createElement('span');
    nama.textContent = item.nama;

    const harga = document.createElement('span');
    harga.className = 'harga';
    harga.textContent = MATA_WANG + item.harga.toFixed(2);

    li.append(nama, harga);
    senarai.append(li);
}

console.log('App Kantin KVKS sedia. Bilangan menu:', senaraiMenu.length);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(() => console.log('Service Worker berjaya didaftarkan!'))
      .catch((err) => console.error('Ralat pendaftaran Service Worker:', err));
  });
}