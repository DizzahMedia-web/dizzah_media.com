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

  function cleanText(value, maxLength) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLength || 80);
  }

  function trackButtonClick(element) {
    if (typeof window.gtag !== "function" || !element) return;

    var label = cleanText(
      element.getAttribute("data-dm-event-label") ||
      element.getAttribute("aria-label") ||
      element.getAttribute("title") ||
      element.textContent ||
      element.id ||
      element.getAttribute("name") ||
      "unlabeled_button"
    );
    var destination = element.tagName.toLowerCase() === "a"
      ? cleanText(element.getAttribute("href"), 200)
      : "";

    window.gtag("event", "button_click", {
      button_name: label || "unlabeled_button",
      button_id: cleanText(element.id, 80),
      button_class: cleanText(element.className, 120),
      destination: destination,
      page_path: window.location.pathname,
      page_title: document.title,
      transport_type: "beacon"
    });
  }

  document.addEventListener("click", function (event) {
    var element = event.target && event.target.closest
      ? event.target.closest("button, [role=button], a.btn, a.button, .btn, .button, [data-dm-event-label]")
      : null;
    if (element) trackButtonClick(element);
  }, true);

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  script.dataset.dizzahAnalytics = "gtag";
  document.head.appendChild(script);
})();
