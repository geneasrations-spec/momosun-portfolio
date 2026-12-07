// ももすん ポートフォリオサイト 共通JavaScript
// 役割は2つだけ：スマホ用メニューの開閉と、フッターの年号を自動で入れること

// 1) スマホ用メニュー：ボタンを押したらサイドバーに "open" クラスを付け外しする
//    CSS側で .sidebar.open のときに画面内へスライドするようになっている
const menuButton = document.querySelector(".menu-button");
const sidebar = document.querySelector(".sidebar");

if (menuButton && sidebar) {
  menuButton.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// 2) フッターの年号（© 2026 の「2026」の部分）を今年に自動で合わせる
const yearEl = document.querySelector(".year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
