const sidebar = document.querySelector('.sidebar');
const toggleBtn = document.querySelector('.sidebar-toggle');
const closeBtn = document.querySelector('.close-btn');

function showSidebar() {
  sidebar.classList.add('show-sidebar');
}

toggleBtn.addEventListener('click', showSidebar);

function hideSidebar() {
  sidebar.classList.remove('show-sidebar');
}

closeBtn.addEventListener('click', hideSidebar);
