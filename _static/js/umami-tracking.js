// Sends a Umami event when a link is clicked. The href-to-event map is read
// from the <script id="umami-events"> block in _layouts/default.html.
(() => {
  const eventsByHref = JSON.parse(document.getElementById('umami-events').textContent);

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || !window.umami) return;

    const eventName = eventsByHref[link.getAttribute('href')];
    if (eventName) umami.track(eventName);
  });
})();
