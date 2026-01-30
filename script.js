let keranjang = [];
let total = 0;

function tambahKeKeranjang(nama, harga, qtyId) {
  let qty = parseInt(document.getElementById(qtyId).value);

  keranjang.push({
    nama: nama,
    harga: harga,
    qty: qty
  });

  total += harga * qty;
  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  let list = document.getElementById("keranjang");
  list.innerHTML = "";

  keranjang.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.nama} x${item.qty} = Rp ${item.harga * item.qty}`;
    list.appendChild(li);
  });

  document.getElementById("total").textContent = total;
}

function pesan() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  document.getElementById("pesan-status").textContent =
    "✅ Pesanan Anda berhasil dibuat. Terima kasih sudah berbelanja!";
  
  keranjang = [];
  total = 0;
  tampilkanKeranjang();
}
