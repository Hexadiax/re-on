(function () {
  var menu = document.getElementById("menu"), mb = document.querySelector(".menu-btn");
  var grupy = [].slice.call(document.querySelectorAll(".grupa > button"));
  function zamknij(poza) { grupy.forEach(function (b) { if (b !== poza) b.setAttribute("aria-expanded", "false"); }); }
  mb.addEventListener("click", function () {
    mb.setAttribute("aria-expanded", String(menu.classList.toggle("otwarte")));
  });
  grupy.forEach(function (b) {
    b.addEventListener("click", function () {
      var o = b.getAttribute("aria-expanded") === "true";
      zamknij(b);
      b.setAttribute("aria-expanded", String(!o));
    });
  });
  document.addEventListener("click", function (e) { if (!e.target.closest(".grupa")) zamknij(); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var o = grupy.filter(function (b) { return b.getAttribute("aria-expanded") === "true"; })[0];
    zamknij();
    if (o) o.focus();
  });
  var druk = document.querySelector("[data-druk]"), duze = document.querySelector("[data-duze]");
  if (druk) druk.addEventListener("click", function () { window.print(); });
  if (duze) duze.addEventListener("click", function () {
    duze.setAttribute("aria-pressed", String(document.body.classList.toggle("duze")));
  });
  [].forEach.call(document.querySelectorAll("[data-karta]"), function (b) {
    b.addEventListener("click", function () {
      var k = b.closest(".karta");
      k.classList.add("wybrana");
      document.body.classList.add("jedna");
      window.print();
    });
  });
  var otwarte = [];
  window.addEventListener("beforeprint", function () {
    otwarte = [].slice.call(document.querySelectorAll("details:not([open])"));
    otwarte.forEach(function (d) { d.open = true; });
  });
  window.addEventListener("afterprint", function () { otwarte.forEach(function (d) { d.open = false; });
    document.body.classList.remove("jedna");
    [].forEach.call(document.querySelectorAll(".wybrana"), function (k) { k.classList.remove("wybrana"); });
  });
})();
