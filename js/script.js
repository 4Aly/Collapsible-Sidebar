let sidebar = document.querySelector(".sidebar");

function openSidebar() {
  if (sidebar.classList.contains("open")) {
    sidebar.classList.remove("open");
  } else {
    sidebar.classList.add("open");
  }
}
