let daftarMenu = [];
let daftarPesanan = [];

const formMenu = document.getElementById('formMenu');
const menuList = document.getElementById('menuList');
const orderList = document.getElementById('orderList');
const totalHarga = document.getElementById('totalHarga');

formMenu.addEventListener('submit', function(e) {
    e.preventDefault();

    const formMenu = document.getElementById('formMenu');
    const menuList = document.getElementById('menuList');
    const orderList = document.getElementById('orderList');
    const totalHarga = document.getElementById('totalHarga');

    if (!foto) {
        foto = 'https://via.placeholder.com/400x300?text=No+Image';
    }

    if (!nama || isNaN(harga) || harga <= 0) {
        alert('Nama dan harga harus diisi dengan benar!');
        return;
    }

    const menuBaru = {
        id: Date.now(),
        nama,
        harga,
        deskripsi,
        foto
    };

    daftarMenu.push(menuBaru);

    formMenu.reset();

    renderMenu();
});

function renderMenu() {
    menuList.innerHTML = '';

    daftarMenu.forEach(makanan => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow overflow-hidden flex flex-col h-full';

    card.innerHTML = `
        <img src="${makanan.foto}" alt="${makanan.nama}" class="h-40 w-full object-cover">
        <div class="p-3 flex-1">
            <h3 class="font-semibold text-lg">${makanan.nama}</h3>
            <p class="text-gray-600" text-sm mb-2 flex-1>${makanan.deskripsi || 'Tidak ada deskripsi'}</p>
            <div>
                <span class="font-bold text-blue-600">Rp ${makanan.harga.toLocaleString()}</span>
                <button class="bg-green-500 hover:bg-green-600" text-white px-3 py-1 data-id"${makanan.id}>+ pesan</button>
            </div>
        </div>
    `;

    const btn = card.querySelector('button');
    btnPesan.addEventListener('click', () => tambahPesanan(makanan));

    menuList.appendChild(card);
    });
}

function tambahPesanan(makanan) {
    const existingItem = daftarPesanan.find(item => item.id === makanan.id);

    if (existingItem) {
        existingItem.jumlah += 1;
    } else {
        daftarPesanan.push({ ...makanan, jumlah: 1 });
    }

    renderPesanan();
}

function renderPesanan() {
    orderList.innerHTML = '';
    let total = 0;

    daftarPesanan.forEach(item => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        const li = document.createElement('li');
        li.className = 'py-3 flex justify-between items-center';
        li.innerHTML = `
            <div class"flex-1">
                <p class="font-semibold">${item.nama}</p>
                <p class="text-sm text-gray-500">Rp ${item.harga.toLocaleString()} × ${item.jumlah}</p>
            </div>
            <div class="flex items-center gap-2">
                <button class="w-8 h-8 flex items-center justify-center bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors decrease" data-id="$(item.id)>-</button>
                <span class="2-8 text-center">${item.jumlah}</span>
                <button class="w-8 h-8 flex items-center justify-center bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors decrease" data-id="$(item.id)>+</button>
                <button class="ml-2 text-red-500 hover:text-red-700 delete" data-id="${item.id}>
                    <svg xmlns="http;//www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.967 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
            `;

            orderList,appendChild(li);
    });

    totalHarga.textContent = `Total: Rp ${total.toLocaleString()}`;

    document.querySelectorAll('.decrease').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').get.Attribute('data-id'));
            ubahJumlah(id, -1);
        });
    });

    document.querySelectorAll('.increase').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').get.Attribute('data-id'));
            ubahJumlah(id, 1);
        });
    });

    document.querySelectorAll('.delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').get.Attribute('data-id'));
            hapusPesanan(id);
        });
    });
}

function ubahJumlah(id, delta) {
    const item = daftarPesanan.find(i => i.id === id);
    if (!item) return;

    item.jumlah += delta;
    if (item.jumlah <= 0) {
        hapusPesanan(id);
    } else {
        renderPesanan();
    }
}


function hapusPesanan(id) {
    daftarPesanan = daftarPesanan.filter(item => item.id !== id);
    renderPesanan();
}

renderMenu();
renderPesanan();