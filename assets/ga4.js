(function () {
  // Load the Google tag once per page. gtag('config') sends the page_view.
  // Do not add a second page_view call here.
  if (window.__ogGa4Loaded) return;
  window.__ogGa4Loaded = true;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  window.gtag("js", new Date());
  window.gtag("config", "G-0GYLCFFVBV");

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-0GYLCFFVBV";
  document.head.appendChild(script);
})();
