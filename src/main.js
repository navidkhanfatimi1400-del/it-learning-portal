
import './style.css'

document.documentElement.lang = 'ps'
document.documentElement.dir = 'rtl'

document.querySelector('#app').innerHTML = `
  <header class="topbar">
    <a class="brand" href="#">
      <span class="brand-icon">ن</span>
      <span>نوید IT اکاډمي</span>
    </a>

    <nav class="navigation">
      <a class="active" href="#home">کور</a>
      <a href="#courses">زده‌کړې</a>
      <a href="#roadmap">زما پلان</a>
      <a href="#about">زموږ په اړه</a>
    </nav>

    <a class="top-button" href="#courses">زده‌کړه پیل کړه ↗</a>
  </header>

  <main>
    <section class="hero-section" id="home">
      <div class="hero-content">
        <span class="eyebrow">✦ ستا د راتلونکي پیل دلته دی</span>
        <h1>د ټکنالوژۍ نړۍ ته<br><span>ښه راغلاست!</span></h1>
        <p class="hero-description">
          له صفر څخه تر مسلکي کچې پورې د معلوماتي ټکنالوژۍ زده‌کړه.
          خپل مهارتونه لوړ کړه، عملي پروژې جوړې کړه او خپل راتلونکی روښانه کړه.
        </p>

        <div class="hero-actions">
          <a href="#courses" class="primary-button">زده‌کړې پیل کړه <span>←</span></a>
          <a href="#roadmap" class="secondary-button">زما د زده‌کړې پلان</a>
        </div>

        <div class="hero-stats">
          <div><strong>۶</strong><span>تخصصي برخې</span></div>
          <div><strong>۱۰۰٪</strong><span>عملي زده‌کړې</span></div>
          <div><strong>وړیا</strong><span>زده‌کړیزې سرچینې</span></div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="visual-card main-visual">
          <div class="visual-top">
            <span class="live-dot"></span>
            <span>زما د زده‌کړې مرکز</span>
            <span class="visual-menu">•••</span>
          </div>
          <div class="visual-symbol">💻</div>
          <h3>د IT مسلکي زده‌کړې</h3>
          <p>نن زده کړه، سبا نوښت وکړه.</p>
          <div class="progress-label"><span>د پرمختګ بېلګه</span><strong>۷۵٪</strong></div>
          <div class="progress-track"><span></span></div>
          <div class="visual-bottom">
            <span>🎯 عملي پروژې</span>
            <span>🚀 نوی مهارت</span>
          </div>
        </div>
        <div class="floating-card floating-one">⚡ عصري ټکنالوژي</div>
        <div class="floating-card floating-two">🌐 نړیوال مهارتونه</div>
      </div>
    </section>

    <section class="welcome-strip">
      <div class="welcome-icon">✦</div>
      <div>
        <strong>هره ورځ یو نوی مهارت زده کړه!</strong>
        <p>له تیورۍ سره عملي پروژه هم جوړه کړه.</p>
      </div>
    </section>

    <section class="courses-section" id="courses">
      <div class="section-heading">
        <div>
          <span class="eyebrow">زموږ تخصصي برخې</span>
          <h2>خپل د زده‌کړې مسیر وټاکه</h2>
          <p>د IT له مهمو برخو سره په عملي ډول بلد شه.</p>
        </div>
        <div class="search-box">
          <span>⌕</span>
          <input id="courseSearch" type="search" placeholder="کورس ولټوه...">
        </div>
      </div>

      <div class="course-grid" id="courseGrid">
        <article class="course-card" data-search="web ویب ډیولپمنټ html css javascript">
          <div class="course-icon icon-blue">🌐</div>
          <span class="course-number">01</span>
          <h3>Web Development</h3>
          <p>د عصري ویب‌سایټونو او ویب اپلېکېشنونو جوړول زده کړه.</p>
          <a href="#roadmap" class="course-link">زده‌کړه پیل کړه <span>←</span></a>
        </article>

        <article class="course-card" data-search="database ډیټابېس sql معلومات">
          <div class="course-icon icon-purple">🗄️</div>
          <span class="course-number">02</span>
          <h3>Database Engineering</h3>
          <p>د معلوماتو ساتنه، تنظیم، SQL او د ډیټابېس مدیریت.</p>
          <a href="#roadmap" class="course-link">زده‌کړه پیل کړه <span>←</span></a>
        </article>

        <article class="course-card" data-search="software سافټویر programming پروګرام">
          <div class="course-icon icon-orange">💻</div>
          <span class="course-number">03</span>
          <h3>Software Development</h3>
          <p>د پروګرام‌لیکنې ژبې او مسلکي سافټویرونه جوړول.</p>
          <a href="#roadmap" class="course-link">زده‌کړه پیل کړه <span>←</span></a>
        </article>

        <article class="course-card" data-search="mobile موبایل android ios">
          <div class="course-icon icon-green">📱</div>
          <span class="course-number">04</span>
          <h3>Mobile Development</h3>
          <p>د Android او iOS لپاره د موبایل اپلېکېشنونو جوړول.</p>
          <a href="#roadmap" class="course-link">زده‌کړه پیل کړه <span>←</span></a>
        </article>

        <article class="course-card" data-search="network شبکې cisco networking">
          <div class="course-icon icon-cyan">🔗</div>
          <span class="course-number">05</span>
          <h3>Network Engineering</h3>
          <p>د کمپیوټري شبکو، سرورونو او Cisco زده‌کړه.</p>
          <a href="#roadmap" class="course-link">زده‌کړه پیل کړه <span>←</span></a>
        </article>

        <article class="course-card" data-search="cybersecurity سایبر امنیت hacking security">
          <div class="course-icon icon-red">🛡️</div>
          <span class="course-number">06</span>
          <h3>Cybersecurity</h3>
          <p>د سیسټمونو ساتنه، امنیتي اصول او اخلاقي هکینګ.</p>
          <a href="#roadmap" class="course-link">زده‌کړه پیل کړه <span>←</span></a>
        </article>
      </div>
      <p id="noResults" class="no-results" hidden>ستاسې د لټون لپاره کوم کورس پیدا نه شو.</p>
    </section>

    <section class="roadmap-section" id="roadmap">
      <div>
        <span class="eyebrow">ستاسې راتلونکی مسیر</span>
        <h2>له زده‌کړې څخه تر مسلکي کېدو</h2>
        <p>زده‌کړه، تمرین، پروژه او نړیواله تجربه؛ هر ګام دې د پرمختګ لپاره دی.</p>
      </div>
      <div class="roadmap-steps">
        <div class="roadmap-step"><span>01</span><div><strong>بنسټونه زده کړه</strong><p>د IT مهم مفاهیم او اصول</p></div></div>
        <div class="roadmap-step"><span>02</span><div><strong>عملي تمرین وکړه</strong><p>کوډ ولیکه او مهارتونه پیاوړي کړه</p></div></div>
        <div class="roadmap-step"><span>03</span><div><strong>پروژې جوړې کړه</strong><p>خپل کارونه په GitHub کې خپاره کړه</p></div></div>
        <div class="roadmap-step"><span>04</span><div><strong>مسلکي کچې ته ورسېږه</strong><p>خپل مهارتونه نړۍ ته وړاندې کړه</p></div></div>
      </div>
    </section>

    <section class="about-section" id="about">
      <div class="about-icon">🚀</div>
      <div>
        <span class="eyebrow">زموږ موخه</span>
        <h2>پوهه، مهارت او نوښت</h2>
        <p>دا مرکز د عملي زده‌کړو لپاره جوړ شوی. زموږ هدف دا دی چې د وړیا سرچینو او عملي پروژو له لارې د ټکنالوژۍ په نړۍ کې پرمختګ وکړو.</p>
      </div>
    </section>
  </main>

  <footer>
    <a class="brand footer-brand" href="#"><span class="brand-icon">ن</span><span>نوید IT اکاډمي</span></a>
    <p>© ۲۰۲۶ ټول حقوق خوندي دي.</p>
    <span>د پوهې سفر دوام لري ✦</span>
  </footer>
`

const searchInput = document.querySelector('#courseSearch')
const courseCards = document.querySelectorAll('.course-card')
const noResults = document.querySelector('#noResults')

searchInput.addEventListener('input', () => {
  const searchText = searchInput.value.trim().toLowerCase()
  let visibleCount = 0

  courseCards.forEach((card) => {
    const searchableText = card.dataset.search.toLowerCase()
    const matches = searchableText.includes(searchText)
    card.hidden = !matches

    if (matches) visibleCount++
  })

  noResults.hidden = visibleCount !== 0
})
