const auditTeaser = document.querySelector('#test .audit-teaser');
if (auditTeaser) {
  const panel = document.getElementById('auditPanel');
  const toggleAudit = () => {
    const expanded = auditTeaser.getAttribute('aria-expanded') === 'true';
    auditTeaser.setAttribute('aria-expanded', String(!expanded));
    if (!expanded) {
      panel.hidden = false;
      panel.style.height = '0px';
      panel.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        panel.style.height = panel.scrollHeight + 'px';
        document.getElementById('test').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
      });
      panel.addEventListener('transitionend', () => { if (auditTeaser.getAttribute('aria-expanded') === 'true') { panel.style.height = 'auto'; panel.style.overflow = 'visible'; } }, {once:true});
    } else {
      panel.style.height = panel.scrollHeight + 'px';
      panel.style.overflow = 'hidden';
      requestAnimationFrame(() => { panel.style.height = '0px'; });
      panel.addEventListener('transitionend', () => { if (auditTeaser.getAttribute('aria-expanded') === 'false') panel.hidden = true; }, {once:true});
    }
  };
  auditTeaser.addEventListener('click', toggleAudit);
  auditTeaser.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggleAudit(); } });
}
const auditEnglish = document.documentElement.lang === 'en';
    const AUDIT_MAP = {
      'render-blocking-resources': {
        title: 'Pagina se încarcă lent din cauza scripturilor',
        desc: 'Există fișiere CSS sau JS care blochează afișarea paginii. Vizitatorii văd un ecran gol câteva secunde.',
        fix: '→ Optimizare fișiere → viteză cu 30–50% mai mare',
        impact: 'high', badge: 'Rezolv în 1–2 zile'
      },
      'uses-optimized-images': {
        title: 'Imaginile sunt prea grele',
        desc: 'Imaginile nu sunt comprimate. Îngreunează pagina și îndepărtează vizitatorii nerăbdători.',
        fix: '→ Conversie WebP + compresie → pagina de 2–3× mai rapidă',
        impact: 'high', badge: 'Rezolv rapid'
      },
      'uses-responsive-images': {
        title: 'Imagini prea mari pe mobil',
        desc: 'Telefoanele descarcă imagini de dimensiuni desktop, consumând date inutil.',
        fix: '→ Imagini responsive → experiență mai bună pe telefon',
        impact: 'high', badge: 'Optimizare mobil'
      },
      'unminified-css': {
        title: 'CSS-ul nu este optimizat',
        desc: 'Fișierele de stil sunt necompresate și mai mari decât trebuie.',
        fix: '→ Minificare CSS → timp de încărcare redus',
        impact: 'medium', badge: 'Fix tehnic simplu'
      },
      'unminified-javascript': {
        title: 'JavaScript-ul nu este optimizat',
        desc: 'Codul JS nu este comprimat, adăugând greutate inutilă paginii.',
        fix: '→ Minificare JS → performanță îmbunătățită',
        impact: 'medium', badge: 'Fix tehnic simplu'
      },
      'uses-text-compression': {
        title: 'Fișierele nu sunt comprimate pe server',
        desc: 'Serverul nu folosește GZIP sau Brotli. Trimite mai multe date decât e necesar.',
        fix: '→ Activare compresie → transfer de date redus cu 60–80%',
        impact: 'high', badge: 'Configurare server'
      },
      'viewport': {
        title: 'Site-ul nu este adaptat pentru mobil',
        desc: 'Pagina nu are setările necesare pentru afișare corectă pe telefon sau tabletă.',
        fix: '→ Fix simplu → vizibil perfect pe orice dispozitiv',
        impact: 'high', badge: 'Rezolv în câteva ore'
      },
      'tap-targets': {
        title: 'Butoanele sunt prea mici pe telefon',
        desc: 'Vizitatorii de pe mobil nu pot apăsa ușor pe butoane. Frustrare = clienți pierduți.',
        fix: '→ Redesign butoane mobile → mai mulți clienți de pe telefon',
        impact: 'high', badge: 'Optimizare mobil'
      },
      'meta-description': {
        title: 'Lipsesc descrierile pentru Google',
        desc: 'Fără meta description, Google nu știe ce să afișeze în rezultate. Pierzi click-uri.',
        fix: '→ Adăugare descrieri SEO → mai multe click-uri din Google',
        impact: 'high', badge: 'SEO on-page'
      },
      'document-title': {
        title: 'Titlul paginii este slab sau lipsește',
        desc: 'Titlul este primul element pe care Google îl vede. Fără el, site-ul nu se indexează corect.',
        fix: '→ Titluri optimizate per pagină → mai ușor de găsit',
        impact: 'high', badge: 'SEO de bază'
      },
      'image-alt': {
        title: 'Imagini fără descriere pentru Google',
        desc: 'Imaginile fără text "alt" nu pot fi indexate de Google. Pierzi trafic din Google Images.',
        fix: '→ Adăugare alt text → imagini indexate corect',
        impact: 'medium', badge: 'SEO + accesibilitate'
      },
      'link-text': {
        title: 'Link-uri fără text descriptiv',
        desc: '"Click aici" sau "Citește mai mult" nu ajută Google să înțeleagă pagina.',
        fix: '→ Text link optimizat → SEO îmbunătățit',
        impact: 'medium', badge: 'SEO on-page'
      },
      'color-contrast': {
        title: 'Text greu de citit',
        desc: 'Unele texte au contrast insuficient față de fundal. Greu de citit pe ecrane sau în soare.',
        fix: '→ Ajustare culori → UX și accesibilitate mai bune',
        impact: 'medium', badge: 'Design fix'
      },
      'font-display': {
        title: 'Textul întârzie să apară',
        desc: 'Fonturile externe blochează afișarea textului. Pagina pare goală câteva momente.',
        fix: '→ font-display: swap → text vizibil instant',
        impact: 'medium', badge: 'Fix rapid'
      },
      'uses-long-cache-ttl': {
        title: 'Resursele nu sunt salvate în cache',
        desc: 'La fiecare vizită, browserul descarcă totul din nou. Lent pentru vizitatorii care revin.',
        fix: '→ Cache configurat → reîncărcare de 5–10× mai rapidă',
        impact: 'medium', badge: 'Configurare server'
      },
      'total-byte-weight': {
        title: 'Pagina este prea grea',
        desc: 'Totalul fișierelor descărcate depășește limitele recomandate, mai ales pe mobil.',
        fix: '→ Optimizare generală → timp de încărcare redus semnificativ',
        impact: 'high', badge: 'Optimizare completă'
      },
      'server-response-time': {
        title: 'Serverul răspunde lent',
        desc: 'Serverul procesează prea lent. Afectează direct scorul Google și experiența utilizatorilor.',
        fix: '→ Caching server sau upgrade hosting → răspuns instant',
        impact: 'high', badge: 'Infrastructură'
      },
      'cumulative-layout-shift': {
        title: 'Elementele sar pe ecran în timp ce se încarcă',
        desc: 'Conținutul se deplasează în timp ce pagina se încarcă. Frustrează vizitatorii, penalizat de Google.',
        fix: '→ Fix layout shifts → pagină stabilă și profesionistă',
        impact: 'high', badge: 'Core Web Vital'
      },
      'is-on-https': {
        title: 'Site-ul nu are HTTPS (nesecurizat)',
        desc: 'Browserele avertizează vizitatorii că site-ul nu este sigur. Google penalizează site-urile HTTP.',
        fix: '→ Activare SSL → site securizat și credibil',
        impact: 'high', badge: 'Securitate de bază'
      },
      'crawlable-anchors': {
        title: 'Unele link-uri nu pot fi accesate de Google',
        desc: 'Anumite link-uri nu sunt vizibile motoarelor de căutare, limitând indexarea site-ului.',
        fix: '→ Fix link-uri → indexare completă în Google',
        impact: 'medium', badge: 'SEO tehnic'
      },
      'structured-data': {
        title: 'Lipsesc datele structurate',
        desc: 'Fără Schema.org, Google nu poate afișa stele, prețuri sau alte informații rich în rezultate.',
        fix: '→ Implementare Schema.org → mai multă vizibilitate în Google',
        impact: 'medium', badge: 'SEO avansat'
      },
    };

    // ── Helpers ───────────────────────────────────────────
    function scoreColor(s) {
      if (s >= 90) return '#22c55e';
      if (s >= 50) return '#f4a825';
      return '#ef4444';
    }

    function normalizeUrl(raw) {
      raw = raw.trim();
      if (!raw.startsWith('http://') && !raw.startsWith('https://')) raw = 'https://' + raw;
      try { new URL(raw); return raw; } catch { return null; }
    }

    // ── Loading ───────────────────────────────────────────
    const loadingMsgs = auditEnglish ? ['Checking page speed...', 'Reviewing SEO...', 'Testing mobile experience...', 'Inspecting images...', 'Checking HTML structure...', 'Reviewing accessibility...', 'Preparing your report...'] : ['Analizăm viteza paginii...', 'Verificăm SEO-ul...', 'Testăm pe mobil...', 'Inspectăm imaginile...', 'Verificăm structura HTML...', 'Analizăm accesibilitatea...', 'Se generează raportul...'];
    let loadingTimer;

    function startLoading(url) {
      document.getElementById('auditLoading').classList.add('active');
      document.getElementById('loadingUrl').textContent = url;
      let i = 0;
      const el = document.getElementById('loadingText');
      el.textContent = loadingMsgs[0];
      loadingTimer = setInterval(() => { i = (i + 1) % loadingMsgs.length; el.textContent = loadingMsgs[i]; }, 2600);
    }

    function stopLoading() {
      clearInterval(loadingTimer);
      document.getElementById('auditLoading').classList.remove('active');
    }

    function resetForm() {
      document.getElementById('auditResults').classList.remove('active');
      document.getElementById('auditError').classList.remove('active');
      document.getElementById('auditLoading').classList.remove('active');
      document.getElementById('auditHero').style.display = '';
      document.getElementById('test').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ── GDPR / Cookie consent detection ───────────────────
    const CONSENT_DOMAINS = [
      'cookielaw.org','cookiebot.com','cookieyes.com','usercentrics',
      'iubenda.com','complianz.io','cookie-script.com','trustarc.com',
      'onetrust.com','didomi.io','cookiefirst.com','termly.io',
      'osano.com','quantcast.mgr.consensu.org','gdpr-cookie',
      'cookie-notice','cookie_notice','cookieconsent',
    ];

    function hasCookieConsent(audits) {
      const items = audits['network-requests']?.details?.items || [];
      const allUrls = items.map(r => r.url || '').join(' ');
      return CONSENT_DOMAINS.some(d => allUrls.includes(d));
    }

    // ── WordPress version detection ────────────────────────
    const WP_RELEASE_DATES = {
      '6.8':'2025-04','6.7':'2024-11','6.6':'2024-07','6.5':'2024-04',
      '6.4':'2023-11','6.3':'2023-08','6.2':'2023-03','6.1':'2022-11',
      '6.0':'2022-05','5.9':'2022-01','5.8':'2021-07','5.7':'2021-03',
      '5.6':'2020-12','5.5':'2020-08','5.4':'2020-03','5.3':'2019-11',
      '5.2':'2019-05','5.1':'2019-02','5.0':'2018-12','4.9':'2017-11',
      '4.8':'2017-06','4.7':'2016-12','4.6':'2016-08',
    };

    function detectWpVersion(audits) {
      const items = audits['network-requests']?.details?.items || [];
      const urls = items.map(r => r.url || '');
      if (!urls.some(u => u.includes('/wp-content/') || u.includes('/wp-includes/'))) return null;
      for (const u of urls) {
        const m = u.match(/\/wp-includes\/[^?#]+\?(?:[^#]*&)?ver=(\d+\.\d+(?:\.\d+)?)/);
        if (m) return m[1];
      }
      return null;
    }

    // ── Render ────────────────────────────────────────────
    function renderResults(data, url, strategy) {
      const cats = data.lighthouseResult?.categories || {};
      const audits = data.lighthouseResult?.audits || {};

      // Scores
      const scoreMap = [
        ['performance', auditEnglish ? 'Performance' : 'Performanță'],
        ['seo', 'SEO'],
        ['accessibility', auditEnglish ? 'Accessibility' : 'Accesibilitate'],
        ['best-practices', 'Best Practices'],
      ];
      let scoresHtml = '';
      for (const [key, label] of scoreMap) {
        if (!cats[key]) continue;
        if (typeof cats[key]?.score !== 'number') continue;
        const s = Math.round(cats[key].score * 100);
        const c = scoreColor(s);
        scoresHtml += `
          <div class="score-card">
            <div class="score-circle-wrap">
              <svg viewBox="0 0 36 36" class="score-svg">
                <circle class="score-track" cx="18" cy="18" r="15.9155"/>
                <circle class="score-fill" cx="18" cy="18" r="15.9155"
                  stroke="${c}" stroke-dasharray="0 100" data-score="${s}"/>
              </svg>
              <span class="score-value" style="color:${c}">${s}</span>
            </div>
            <span class="score-label">${label}</span>
          </div>`;
      }
      document.getElementById('scoresGrid').innerHTML = scoresHtml;

      // Issues
      const high = [], medium = [];
      for (const [id, info] of Object.entries(AUDIT_MAP)) {
        const a = audits[id];
        if (!a || a.score === null || a.score >= 0.9) continue;
        const savings = a.displayValue ? `<p class="audit-savings">${a.displayValue}</p>` : '';
        const card = `
          <div class="audit-card ${info.impact}">
            <div class="audit-impact"><span class="impact-dot"></span>Impact ${info.impact === 'high' ? 'ridicat' : 'mediu'}</div>
            <h3>${info.title}</h3>
            <p>${info.desc}</p>
            ${savings}
            <div class="audit-fix">${info.fix}</div>
            <span class="audit-badge">${info.badge}</span>
          </div>`;
        info.impact === 'high' ? high.push(card) : medium.push(card);
      }
      // WordPress age check
      const wpVersion = detectWpVersion(audits);
      if (wpVersion) {
        const key = wpVersion.split('.').slice(0, 2).join('.');
        const rel = WP_RELEASE_DATES[key];
        if (rel) {
          const [ry, rm] = rel.split('-').map(Number);
          const ageMonths = (new Date().getFullYear() - ry) * 12 + (new Date().getMonth() + 1 - rm);
          if (ageMonths > 12) {
            const years = Math.floor(ageMonths / 12);
            const ageText = auditEnglish ? `${years} ${years === 1 ? 'year' : 'years'}` : (years === 1 ? '1 an' : `${years} ani`);
            high.unshift(`
              <div class="audit-card high">
                <div class="audit-impact"><span class="impact-dot"></span>Impact ridicat</div>
                <h3>WordPress ${wpVersion} - fără actualizări de ${ageText}</h3>
                <p>Versiunea ta de WordPress a fost lansată acum ${ageText}. Site-urile neactualizate sunt principala țintă a atacurilor automate - vulnerabilitățile cunoscute sunt exploatate activ pe internet.</p>
                <div class="audit-fix">→ Update WordPress + teme + pluginuri → site securizat și stabil</div>
                <span class="audit-badge">Securitate critică</span>
              </div>`);
          }
        }
      }

      // GDPR cookie consent check
      if (!hasCookieConsent(audits)) {
        high.unshift(`
          <div class="audit-card high">
            <div class="audit-impact"><span class="impact-dot"></span>Impact ridicat</div>
            <h3>Lipsă banner cookie - risc GDPR</h3>
            <p>Nu am detectat niciun serviciu de cookie consent pe site. Conform GDPR (Regulamentul UE 679/2016), vizitatorii trebuie să-și dea acordul înainte ca site-ul să stocheze cookie-uri. Autoritatea română ANSPDCP emite amenzi activ.</p>
            <div class="audit-fix">→ Implementare banner cookie + politică de confidențialitate → conformitate GDPR</div>
            <p style="font-size:12px;color:var(--subtle);margin:8px 0 10px;">Amenzi: până la <strong>10.000.000 €</strong> sau 2% din cifra de afaceri globală. <em>Notă: dacă bannerul este integrat direct în tema site-ului, este posibil să nu fie detectat automat.</em></p>
            <span class="audit-badge">Conformitate legală</span>
          </div>`);
      }

      const all = [...high, ...medium];

      let issuesHtml = '';
      if (all.length === 0) {
        issuesHtml = `
          <div class="audit-all-good">
            <h3 style="color:#22c55e">Site-ul tău arată bine! ✓</h3>
            <p>Nu am găsit probleme majore. Dacă vrei să duci site-ul la nivelul următor, îmi poți scrie oricând.</p>
          </div>`;
      } else {
        issuesHtml = `
          <div class="issues-header">
            <h2>Am găsit <span class="accent">${all.length === 1 ? 'o problemă' : all.length >= 20 ? `${all.length} de probleme` : `${all.length} probleme`}</span></h2>
            <p>Acestea sunt lucrurile care îți afectează site-ul chiar acum - și pe care le pot rezolva rapid.</p>
          </div>
          <div class="issues-grid">${all.join('')}</div>`;
      }
      document.getElementById('issuesContainer').innerHTML = auditEnglish ? issuesHtml.replaceAll('Am găsit', 'Found').replaceAll('probleme', 'issues').replaceAll('problemă', 'issue') : issuesHtml;

      // URL label
      try {
        document.getElementById('resultUrl').textContent = new URL(url).hostname + (strategy ? ` · ${strategy}` : '');
      } catch { document.getElementById('resultUrl').textContent = url; }

      // CTA
      if (all.length > 0) {
        document.getElementById('ctaTitle').textContent =
          all.length === 1 ? (auditEnglish ? 'I can fix this issue.' : 'Pot rezolva această problemă.') : (auditEnglish ? `I can fix all ${all.length} issues.` : `Pot rezolva toate cele ${all.length} probleme.`);
        const encodedUrl = encodeURIComponent(url);
        document.getElementById('ctaEmail').href = `/#contact?site=${encodedUrl}`;
        document.getElementById('auditCta').style.display = 'grid';
      }

      document.getElementById('auditResults').classList.add('active');

      // Animate score circles
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.querySelectorAll('.score-fill[data-score]').forEach(c => {
          const s = parseInt(c.dataset.score);
          c.style.strokeDasharray = `${s} ${100 - s}`;
        });
      }));

      // Stagger cards
      document.querySelectorAll('.audit-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
        setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, 80 + i * 70);
      });

      document.getElementById('test').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // ── Submit ────────────────────────────────────────────
    const auditForm = document.getElementById('auditForm');
    auditForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const url = normalizeUrl(document.getElementById('urlInput').value);
      const strategy = document.getElementById('auditStrategy')?.value || 'mobile';
      const errorTitle = document.getElementById('errorTitle');
      const errorMsg = document.getElementById('errorMsg');

      if (!url) {
        document.getElementById('auditError').classList.add('active');
        errorTitle.textContent = auditEnglish ? 'Invalid URL' : 'URL invalid';
        errorMsg.textContent = auditEnglish ? 'Enter a valid public website URL.' : 'Introdu un URL public valid, de exemplu https://site.ro.';
        return;
      }

      document.getElementById('auditHero').style.display = 'none';
      document.getElementById('auditError').classList.remove('active');
      document.getElementById('auditResults').classList.remove('active');
      document.getElementById('auditCta').style.display = 'none';
      startLoading(url);
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 90000);

      try {
        const response = await fetch('/api/pagespeed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url, strategy }),
          signal: controller.signal
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          const error = new Error(payload.message || 'AUDIT_FAILED');
          error.code = payload.code || 'AUDIT_FAILED';
          error.status = response.status;
          throw error;
        }
        if (!payload.lighthouseResult?.categories) {
          const error = new Error('Unexpected PageSpeed response');
          error.code = 'INVALID_RESPONSE';
          throw error;
        }
        renderResults(payload, url, strategy === 'desktop' ? (auditEnglish ? 'Desktop' : 'Desktop') : (auditEnglish ? 'Mobile' : 'Mobil'));
      } catch (error) {
        console.error('[PageSpeed audit]', { code: error.code || error.name, status: error.status, message: error.message });
        document.getElementById('auditHero').style.display = '';
        document.getElementById('auditError').classList.add('active');
        const messages = {
          INVALID_URL: [auditEnglish ? 'Invalid website URL' : 'URL invalid', auditEnglish ? 'Enter a valid public HTTP or HTTPS website.' : 'Introdu un site public cu adresă HTTP sau HTTPS.'],
          WEBSITE_UNREACHABLE: [auditEnglish ? 'Website could not be reached' : 'Site-ul nu poate fi accesat', auditEnglish ? 'Check that the website is online and allows Google Lighthouse to access it.' : 'Verifică dacă site-ul este online și permite accesul Google Lighthouse.'],
          API_KEY_MISSING: [auditEnglish ? 'Audit temporarily unavailable' : 'Audit indisponibil momentan', auditEnglish ? 'The PageSpeed service is not configured. Please try again later.' : 'Serviciul PageSpeed nu este configurat. Încearcă din nou mai târziu.'],
          API_KEY_INVALID: [auditEnglish ? 'PageSpeed configuration error' : 'Eroare de configurare PageSpeed', auditEnglish ? 'The Google API key is invalid or restricted incorrectly.' : 'Cheia Google API este invalidă sau are restricții incorecte.'],
          QUOTA_EXCEEDED: [auditEnglish ? 'PageSpeed request limit reached' : 'Limita de cereri PageSpeed a fost atinsă', auditEnglish ? 'Please wait a few minutes and retry.' : 'Așteaptă câteva minute și încearcă din nou.'],
          GOOGLE_UNAVAILABLE: [auditEnglish ? 'Google PageSpeed is temporarily unavailable' : 'Google PageSpeed este indisponibil momentan', auditEnglish ? 'Please retry shortly.' : 'Încearcă din nou în câteva momente.'],
          TIMEOUT: [auditEnglish ? 'The audit took too long' : 'Analiza a durat prea mult', auditEnglish ? 'The request timed out. Please retry.' : 'Cererea a expirat. Încearcă din nou.'],
          INVALID_RESPONSE: [auditEnglish ? 'Unexpected audit response' : 'Răspuns neașteptat de la audit', auditEnglish ? 'Google returned incomplete results. Please retry.' : 'Google a returnat rezultate incomplete. Încearcă din nou.']
        };
        const key = error.name === 'AbortError' ? 'TIMEOUT' : (error.code || 'GOOGLE_UNAVAILABLE');
        const copy = messages[key] || [auditEnglish ? 'Could not analyse this website' : 'Nu am putut analiza site-ul', auditEnglish ? 'Please check the URL and retry.' : 'Verifică URL-ul și încearcă din nou.'];
        errorTitle.textContent = copy[0];
        errorMsg.textContent = copy[1];
      } finally {
        clearTimeout(timeout);
        stopLoading();
      }
    });
  