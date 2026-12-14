# Alexandru Ghiță — dezvoltare web, aplicații și consultanță AI

> Document Markdown de referință pentru conținutul public al site-ului [alexandrughita.eu](https://alexandrughita.eu/). Limba: română. Ultima revizie: 14 decembrie 2026.

## Profil

**Alexandru Ghiță** este dezvoltator web full-stack independent, cu sediul în Timișoara, România. Lucrează direct cu antreprenori și firme mici, de la prima discuție până la lansare.

- Experiență: peste 12 ani în dezvoltare web și proiecte WordPress.
- Parcurs: QA, frontend și dezvoltare full-stack.
- Proiecte livrate: peste 50 de site-uri.
- Arii principale: WordPress, WooCommerce, Laravel, aplicații web, SEO tehnic și local, AI Search și automatizări AI.
- Colaborare: Timișoara, România și remote.
- Site: https://alexandrughita.eu/
- Versiune în engleză: https://alexandrughita.eu/en/
- E-mail: [holla@alexandrughita.eu](mailto:holla@alexandrughita.eu)
- WhatsApp: https://wa.me/40723360305
- CV: https://alexandrughita.eu/Alexandru-Daniel-Ghita_CV_EN.pdf
- GitHub: https://github.com/alexandrughita

## Servicii

### Site-uri WordPress de la zero

Planificarea paginilor pornind de la nevoile clienților, implementare WordPress, design responsive și testarea fluxurilor de contact pe mobil și desktop.

### Redesign și optimizare de performanță

Păstrarea conținutului și a adreselor URL valoroase, îmbunătățirea navigării, optimizarea imaginilor și compararea performanței înainte și după intervenții.

### Magazine online

Implementare și configurare WooCommerce, plăți, livrare, facturare și testarea întregului flux de comandă.

### Aplicații web personalizate

Aplicații construite cu Laravel, PHP, JavaScript și tehnologii frontend moderne, adaptate proceselor unei afaceri.

### SEO local și AI Search

Auditarea profilului Google Business Profile, a paginilor locale și a accesibilității conținutului pentru motoarele de căutare și asistenții AI. Clarificarea serviciilor și zonelor deservite, îmbunătățirea răspunsurilor la întrebările clienților și adăugarea de date structurate care reflectă conținutul vizibil. Rezultatele sunt evaluate prin verificări comparative; nicio optimizare nu garantează menționarea într-un răspuns AI.

### Analytics și conversii

Configurarea Google Analytics 4 și Google Tag Manager pentru măsurarea formularelor, apelurilor și comenzilor, astfel încât sursele cererilor comerciale să poată fi evaluate.

### Consultanță și automatizări AI

Identificarea sarcinilor repetitive și testarea unor soluții practice cu ChatGPT, Claude sau Gemini, în funcție de instrumentele și procesele existente. Exemple:

- Asistent intern care caută în documentele aprobate și respectă permisiunile de acces.
- Transformarea solicitărilor primite prin e-mail în ciorne de oferte, cu verificare umană înainte de trimitere.
- Asistent pentru întrebările vizitatorilor unui site, cu escaladare către echipă când este necesar.
- Răspunsuri cu surse verificabile și confirmare atunci când documentele conțin informații contradictorii.

Principiu de lucru: AI-ul sprijină echipa; deciziile și aprobările importante rămân la oameni.

### Suport e-Factura pentru firme mici din România

Serviciul [e-Factura simplă pentru firme mici](https://alexandrughita.eu/e-factura/) oferă suport operațional pentru ANAF și SPV:

- Setup inițial SPV gratuit în cadrul onboardingului pentru clienții care continuă cu serviciul.
- Suport lunar pentru firme care emit facturi constant.
- Suport per factură pentru volume mici sau nevoi punctuale.
- Asistență pentru erori, validări și retransmiterea facturilor.

## Proiecte selectate

### billi — aplicație de facturare electronică

[Pagina proiectului](https://alexandrughita.eu/studiu-de-caz/billi/)

Aplicație web pentru firme mici din România, care creează, gestionează și exportă facturi electronice conforme cu cerințele ANAF, fără complexitatea soluțiilor enterprise.

- Generare automată XML UBL 2.1 / CIUS-RO pentru RO e-Factura.
- Căutare automată a datelor companiei prin CUI folosind API-ul public ANAF.
- Export PDF și trimitere prin e-mail.
- Suport RON și EUR, calcul TVA și numerotare pe serii.
- Stack: Laravel 12, PHP 8.4, Alpine.js, Tailwind CSS, SQLite, DOMPDF, API ANAF.
- Infrastructura descrisă în studiul de caz: Docker și Fly.io.

### Document Portal — management securizat de documente

[Pagina proiectului](https://alexandrughita.eu/studiu-de-caz/document-portal/)

Portal B2B pentru companii de construcții care distribuie documente către clienți, subcontractanți și consultanți, cu control granular al accesului.

- Acces la nivel de proiect, folder sau fișier.
- Permisiuni separate pentru vizualizare, descărcare și notificări.
- Fișiere păstrate în afara directorului public și livrate prin controller după verificarea accesului.
- Roluri pentru administratori, personal, subcontractanți, consultanți și beneficiari.
- Istoric de acces, confirmări de citire, notificări e-mail și export ZIP la închiderea proiectului.
- Instalare separată per client, cu branding configurabil.
- Stack: Laravel 13, PHP 8.3+, Blade, Alpine.js, Tailwind CSS, MySQL și hosting SiteGround.

### TrackGlow — platformă AI de audio mastering

[Pagina proiectului](https://alexandrughita.eu/studiu-de-caz/trackglow/)

Platformă de audio mastering asistat de AI, destinată producătorilor home-studio și artiștilor independenți. Utilizatorul încarcă o piesă, alege un preset și descarcă rezultatul procesat.

- Procesare audio în două etape: matching spectral/EQ și loudness, apoi efecte specifice profilului.
- Preseturi de artist și stil, control wet/dry și posibilitatea de a compara versiuni.
- Detectarea BPM-ului și a tonalității.
- Încărcare de piesă de referință.
- Stack: Next.js, React, TypeScript, Python, Matchering, Spotify Pedalboard, FFmpeg, Supabase, Cloudflare R2, Upstash Redis, Vercel și Fly.io.

### instasist — SaaS AI pentru conținut Instagram

[Pagina proiectului](https://alexandrughita.eu/studiu-de-caz/instasist/)

Aplicație SaaS care generează carusele Instagram cu identitate vizuală personalizată, caption-uri și hashtag-uri, animații și export video pentru Reels.

- Onboarding conversațional AI pentru configurarea brandului.
- Generare de conținut cu Gemini.
- Publicare directă prin Meta Graph API.
- Export JPG și MP4 pentru Reels, cu randare Puppeteer și FFmpeg.
- Branding multi-tenant, teme personalizate și nivel premium.
- Stack: Node.js, PostgreSQL, Gemini, Supabase Storage, Puppeteer, FFmpeg și Meta Graph API.

### approape.ro — platformă de listări bazată pe locație

[Studiu de caz](https://alexandrughita.eu/studiu-de-caz/approape/)

Platformă de listări pentru piața din România, construită cu React și Firebase, cu pagini de profil și oraș pre-randate pentru SEO.

- Peste 2.000 de profiluri și peste 100 de orașe, conform studiului de caz.
- Navigare pe hartă și în listă, pagini de oraș, servicii și profiluri.
- Generare statică și middleware Edge pentru actualizarea profilurilor editate după build.
- Ratinguri agregate server-side și limitate la vizitatori eligibili.
- Albume private, feed pentru creatori și flux de aprobare a accesului.
- Pipeline SEO pentru sitemap-uri, JSON-LD, pagini crawlable și audit automat în CI.
- Stack: React 19, TypeScript, Vite, Tailwind CSS, Firebase Auth, Firestore, Cloud Functions, Cloud Storage, Vercel Edge și Leaflet.

## Întrebări frecvente

### Cât costă un site?

Un site simplu de prezentare pornește de la câteva sute de euro. Pentru un magazin sau o aplicație, funcțiile și integrările sunt estimate separat după prima discuție.

### Cât durează lansarea?

De regulă, 1–3 săptămâni pentru un site de prezentare și 4–8 săptămâni pentru un magazin sau o aplicație, în funcție de conținut și complexitate.

### Pot păstra site-ul actual?

Da. Site-ul este verificat înainte, apoi sunt identificate elementele care pot fi păstrate, reparate sau refăcute.

### Trebuie să cumpăr abonamente AI?

Nu neapărat. Se verifică instrumentele deja disponibile, utilizatorii și datele implicate. Costul licențelor și al integrărilor se compară cu timpul economisit într-un test pilot.

## Contact și colaborare

Pentru proiecte web, magazine online, aplicații Laravel, SEO tehnic/local sau consultanță AI:

- E-mail: holla@alexandrughita.eu
- WhatsApp: https://wa.me/40723360305
- Locație: Timișoara, România
- Colaborare remote: disponibilă

Prima discuție este gratuită.

## Pagini publice

- [Pagina principală în română](https://alexandrughita.eu/)
- [Pagina principală în engleză](https://alexandrughita.eu/en/)
- [Suport e-Factura](https://alexandrughita.eu/e-factura/)
- [Studiu de caz: approape.ro](https://alexandrughita.eu/studiu-de-caz/approape/)
- [Studiu de caz: billi](https://alexandrughita.eu/studiu-de-caz/billi/)
- [Studiu de caz: Document Portal](https://alexandrughita.eu/studiu-de-caz/document-portal/)
- [Studiu de caz: instasist](https://alexandrughita.eu/studiu-de-caz/instasist/)
- [Studiu de caz: TrackGlow](https://alexandrughita.eu/studiu-de-caz/trackglow/)
