/* Анти-FOUC: виставляє тему до першого рендеру (дефолт — темна). */
(function () {
  try {
    var light = localStorage.getItem("theme") === "light";
    var c = document.documentElement.classList;
    c.toggle("light", light);
    c.toggle("dark", !light);
  } catch {}
})();
