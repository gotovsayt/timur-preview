(function () {
  var VK = "https://vk.me/id424993095";
  var VIDEO = "https://vkvideo.ru/video_ext.php?oid=-84923713&id=456270613&hd=2&t=15m20s&autoplay=1";
  var TEXT = {
    promo: "Здравствуйте, Тимур! Хочу обсудить продвижение. Я занимаюсь ",
    ads: "Здравствуйте, Тимур! Интересует реклама у блогеров. Я занимаюсь ",
    content: "Здравствуйте, Тимур! Нужна съёмка. Расскажу о задаче: ",
    other: "Здравствуйте, Тимур! Есть идея: "
  };
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };

  // меню на телефоне
  var burger = $(".burger"), menu = $("#menu");
  function setMenu(open) { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  // подсветка раздела в меню
  var links = all("#menu a");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (x) {
      if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + x.target.id); });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  all("main section").forEach(function (s) { io.observe(s); });

  // видео: плеер ВК грузится только после нажатия, чтобы страница открывалась быстро
  $("#play").addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = VIDEO;
    f.title = "Тимур Кузнецов в программе «Ну, посмотрим»";
    f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    f.allowFullscreen = true;
    var p = $("#player");
    p.textContent = "";
    p.classList.add("is-on");
    p.appendChild(f);
  });

  // фото крупно
  var lb = $("#lb"), li = lb.querySelector("img"), lc = lb.querySelector("figcaption");
  all(".ph").forEach(function (b) {
    b.addEventListener("click", function () {
      var im = b.querySelector("img");
      li.src = im.src; li.alt = im.alt; lc.textContent = b.dataset.cap || "";
      lb.showModal();
    });
  });
  lb.addEventListener("click", function (e) { if (e.target !== li) lb.close(); });

  // сообщение по теме
  var msg = $("#msg"), st = $("#st"), chips = all(".chips button");
  function pick(t) {
    var own = msg.value && !Object.keys(TEXT).some(function (k) { return TEXT[k] === msg.value; });
    chips.forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.t === t); });
    if (!own) msg.value = TEXT[t]; // то, что человек написал сам, не затираем
    st.textContent = "";
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { pick(c.dataset.t); }); });
  all("[data-topic]").forEach(function (a) { a.addEventListener("click", function () { pick(a.dataset.topic); }); });
  pick("promo");

  $("#send").addEventListener("click", function () {
    msg.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    if (navigator.clipboard) navigator.clipboard.writeText(msg.value).catch(function () {});
    st.textContent = ok || navigator.clipboard ? "Текст скопирован. Вставьте его в переписку" : "Скопируйте текст и вставьте его в переписку";
    window.open(VK, "_blank", "noopener");
  });
})();
