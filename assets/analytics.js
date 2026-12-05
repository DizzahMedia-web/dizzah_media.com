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

  function showAnalyticsNotice() {
    var storageKey = "dizzah_analytics_notice_seen";
    var alreadySeen = false;
    try {
      alreadySeen = window.localStorage.getItem(storageKey) === "1";
    } catch (error) {
      alreadySeen = false;
    }
    if (alreadySeen || document.getElementById("dizzahAnalyticsNotice")) return;

    var style = document.createElement("style");
    style.textContent =
      "#dizzahAnalyticsNotice{position:fixed;left:16px;right:16px;bottom:16px;z-index:4000;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:16px 18px;background:#17113d;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:14px;box-shadow:0 16px 45px rgba(0,0,0,.28);font:14px/1.5 Arial,sans-serif}#dizzahAnalyticsNotice p{margin:0;max-width:760px}#dizzahAnalyticsNotice a{color:#e7ddff;text-decoration:underline;font-weight:700}#dizzahAnalyticsNotice button{border:0;border-radius:8px;padding:10px 14px;background:#fff;color:#17113d;font-weight:800;cursor:pointer;white-space:nowrap}@media(max-width:650px){#dizzahAnalyticsNotice{align-items:stretch;flex-direction:column;gap:10px;bottom:10px;margin:0 0}#dizzahAnalyticsNotice button{width:100%}}";
    document.head.appendChild(style);

    var notice = document.createElement("aside");
    notice.id = "dizzahAnalyticsNotice";
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-label", "Taarifa ya cookies na analytics");
    notice.innerHTML =
      "<p>Tunatumia cookies na Google Analytics kupima matumizi ya tovuti, kama wageni na mibofyo, ili kuboresha huduma za Dizzah Media. <a href=\"Privacy.html\">Soma Privacy Policy</a>.</p>" +
      "<button type=\"button\" aria-label=\"Funga taarifa ya analytics\">Sawa, nimeelewa</button>";

    function dismissNotice() {
      try { window.localStorage.setItem(storageKey, "1"); } catch (error) {}
      notice.remove();
      style.remove();
    }
    notice.querySelector("button").addEventListener("click", dismissNotice);
    document.body.appendChild(notice);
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showAnalyticsNotice);
  } else {
    showAnalyticsNotice();
  }
})();
