(() => {
  const button = document.getElementById("lang");
  const items = document.querySelectorAll("[data-ar][data-en]");
  let language = "ar";
  button.addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.dir = language === "ar" ? "rtl" : "ltr";
    items.forEach(item => item.innerHTML = item.getAttribute("data-" + language));
    button.textContent = language === "ar" ? "EN" : "ع";
    button.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
  });
})();
