/* Dizzah Media — member access gate
   Client-side experience layer; admin authorization remains enforced separately. */
(() => {
  const protectedPages = new Set([
    'news.html', 'simulizi.html', 'movies.html', 'originals.html',
    'videos.html', 'gallery.html', 'podcasts.html', 'motivation.html',
    'Live.html', 'Search.html', 'Profile.html', 'article.html'
  ]);

  const page = location.pathname.split('/').pop() || 'index.html';
  if (!protectedPages.has(page)) return;

  const SUPABASE_URL = 'https://otmejtcequreccarwvkt.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_9vUQ1lhAWELSbSGrk7Aw_Q_0h0-WvuX';
  const ownerEmails = new Set([
    'shabanikhamissally@gmail.com',
    'shabarnkhamisskhamiss@gmail.com'
  ]);
  const next = `${page}${location.search}${location.hash}`;
  const nextParam = encodeURIComponent(next);

  document.documentElement.classList.add('dm-membership-pending');

  const safeHref = (file) => `${file}?next=${nextParam}`;

  function renderGate(title, message, retry = false) {
    const mount = () => {
      if (!document.body) return;
      document.body.innerHTML = `
        <main class="dm-membership-gate" aria-labelledby="dm-membership-title">
          <div class="dm-membership-gate-card">
            <a class="dm-membership-brand" href="index.html" aria-label="Rudi Dizzah Media">
              <img src="assets/dizzah-logo-profile.jpg" alt="Dizzah Media" width="72" height="72">
              <span>DIZZAH MEDIA<small>Hakika Leo, Kesho kwa Ubora Zaidi.</small></span>
            </a>
            <span class="dm-membership-kicker">DIZZAH MEDIA COMMUNITY</span>
            <h1 id="dm-membership-title">${title}</h1>
            <p>${message}</p>
            <div class="dm-membership-actions">
              <a class="dm-membership-primary" href="${safeHref('Register.html')}">Jisajili bure</a>
              <a class="dm-membership-secondary" href="${safeHref('Login.html')}">Nina akaunti — Ingia</a>
            </div>
            ${retry ? '<button class="dm-membership-retry" type="button">Jaribu tena</button>' : ''}
            <a class="dm-membership-home" href="index.html">← Endelea kuangalia preview ya Dizzah Media</a>
          </div>
        </main>`;
      document.documentElement.classList.remove('dm-membership-pending');
      document.querySelector('.dm-membership-retry')?.addEventListener('click', () => location.reload());
    };
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }

  function loadSupabase() {
    if (window.supabase?.createClient) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  (async () => {
    try {
      await loadSupabase();
      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      if (data?.session?.user) {
        document.documentElement.classList.remove('dm-membership-pending');
        document.documentElement.dataset.dmMember = ownerEmails.has(data.session.user.email?.toLowerCase()) ? 'owner' : 'member';
        return;
      }
      renderGate('Karibu kwenye Dizzah Media', 'Preview ipo wazi kwa kila mtu. Jisajili au ingia ili uendelee ndani na kusoma, kutazama na kuchunguza maudhui ya kipekee.');
    } catch (error) {
      console.error('Dizzah membership gate:', error);
      renderGate('Tuthibitishe akaunti yako', 'Mfumo wa uanachama haujapatikana kwa sasa. Jaribu tena au ingia kwenye akaunti yako baada ya mtandao kurejea.', true);
    }
  })();
})();
