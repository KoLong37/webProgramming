// 부드러운 스크롤 이동
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// 탭 전환 기능 (fav.html에서 사용)
function showTab(tabName) {
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".content").forEach(content => content.classList.remove("active"));

  document.querySelector(`.tab[onclick="showTab('${tabName}')"]`).classList.add("active");
  document.getElementById(tabName).classList.add("active");
}