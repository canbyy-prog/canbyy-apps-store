<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Canbyy Apps Store</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="topbar">
    <h1>Canbyy Apps Store</h1>
    <input id="search-input" type="search" placeholder="Cari aplikasi..." />
    <button id="open-cart" type="button">Keranjang (<span id="cart-count">0</span>)</button>
  </header>

  <main>
    <section id="catalog" class="catalog"></section>
  </main>

  <aside id="cart-drawer" class="cart-drawer hidden">
    <div class="cart-head">
      <h2>Keranjang</h2>
      <button id="close-cart" type="button">✕</button>
    </div>

    <ul id="cart-items" class="cart-items"></ul>
    <p>Total: <strong id="cart-total">Rp 0</strong></p>

    <div class="qris-box">
      <p>Nominal QRIS: <strong id="qris-amount">Rp 0</strong></p>
      <img src="qris.png" alt="QRIS Pembayaran" class="qris-img" />
    </div>

    <div class="buyer-fields">
      <label for="buyer-name">Nama</label>
      <input type="text" id="buyer-name" name="buyer-name" placeholder="Contoh: Yusi" required />

      <label for="buyer-wa">Nomor WA</label>
      <input type="tel" id="buyer-wa" name="buyer-wa" placeholder="08xxxxxxxxxx" required />

      <label for="buyer-x">Username X (opsional)</label>
      <input type="text" id="buyer-x" name="buyer-x" placeholder="@username" />
    </div>

    <label class="confirm-row">
      <input type="checkbox" id="paid-confirm" />
      <span>Aku sudah scan &amp; bayar QRIS</span>
    </label>

    <button id="checkout-wa" type="button">Kirim &amp; Konfirmasi WA</button>
  </aside>

  <script src="script.js"></script>
</body>
</html>
