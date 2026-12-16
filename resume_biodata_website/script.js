// Small JavaScript enhancement: show the current year in every page footer.
document.addEventListener("DOMContentLoaded", function () {
  const yearElements = document.querySelectorAll("#year");
  yearElements.forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });
});
