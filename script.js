/* ======================
   PENCARIAN DATA
====================== */

document.getElementById("searchInput").addEventListener("keyup", function () {
  let input = this.value.toLowerCase();
  let rows = document.querySelectorAll("#tabelMahasiswa tbody tr");

  rows.forEach(function (row) {
    let nama = row.cells[0].textContent.toLowerCase();
    let nim = row.cells[1].textContent.toLowerCase();
    let jurusan = row.cells[2].textContent.toLowerCase();
    let ipk = row.cells[3].textContent.toLowerCase();

    if (
      nama.includes(input) ||
      nim.includes(input) ||
      jurusan.includes(input) ||
      ipk.includes(input)
    ) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

/* ======================
   TAMBAH DATA
====================== */

function tambahData() {
  let nama = document.getElementById("nama").value;
  let nim = document.getElementById("nim").value;
  let jurusan = document.getElementById("jurusan").value;
  let ipk = document.getElementById("ipk").value;

  if (nama == "" || nim == "" || jurusan == "" || ipk == "") {
    alert("Semua data harus diisi!");
    return;
  }

  let tabel = document
    .getElementById("tabelMahasiswa")
    .getElementsByTagName("tbody")[0];

  let baris = tabel.insertRow();

  baris.insertCell(0).innerHTML = nama;
  baris.insertCell(1).innerHTML = nim;
  baris.insertCell(2).innerHTML = jurusan;
  baris.insertCell(3).innerHTML = ipk;
  baris.insertCell(4).innerHTML =
    '<button onclick="hapusData(this)">Hapus</button>';

  document.getElementById("nama").value = "";
  document.getElementById("nim").value = "";
  document.getElementById("jurusan").value = "";
  document.getElementById("ipk").value = "";
}

/* ======================
   HAPUS DATA
====================== */

function hapusData(button) {
  let baris = button.parentElement.parentElement;
  baris.remove();
}

/* ======================
   SORT TABEL
====================== */

function sortTable(n) {
  let table = document.getElementById("tabelMahasiswa");
  let rows = Array.from(table.rows).slice(1);
  let ascending = table.getAttribute("data-sort") !== "asc";

  rows.sort(function (a, b) {
    let x = a.cells[n].innerText;
    let y = b.cells[n].innerText;

    if (!isNaN(x) && !isNaN(y)) {
      return ascending ? x - y : y - x;
    }

    return ascending ? x.localeCompare(y) : y.localeCompare(x);
  });

  table.setAttribute("data-sort", ascending ? "asc" : "desc");

  rows.forEach(function (row) {
    table.tBodies[0].appendChild(row);
  });
}
