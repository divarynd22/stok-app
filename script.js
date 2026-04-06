let produk = [];

function tampilkanProduk() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  produk.forEach((item, index) => {
    list.innerHTML += `
      <li>
        ${item.nama} - Stok: ${item.stok}
        <button onclick="jual(${index})">Jual</button>
        <button onclick="restock(${index})">Restock</button>
      </li>
    `;
  });
}

function tambahProduk() {
  const nama = document.getElementById("nama").value;
  const stok = parseInt(document.getElementById("stok").value);

  produk.push({ nama, stok });
  tampilkanProduk();
}

function jual(index) {
  if (produk[index].stok > 0) {
    produk[index].stok--;
    if (produk[index].stok < 5) {
      alert("⚠️ Stok menipis!");
    }
    tampilkanProduk();
  }
}

function restock(index) {
  produk[index].stok += 5;
  tampilkanProduk();
}