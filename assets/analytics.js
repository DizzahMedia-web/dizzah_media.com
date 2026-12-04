/* Dizzah Media — Google Analytics 4 */
(function () {
  "use strict";

  var measurementId = "G-DNJ81F48D4";
  if (!measurementId || document.querySelector('script[data-dizzah-analytics="gtag"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  script.dataset.dizzahAnalytics = "gtag";
  document.head.appendChild(script);
})();
