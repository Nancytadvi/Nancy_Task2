const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursorRing');
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top = e.clientY + 'px';
      // Parallax orbs
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      document.getElementById('orb1').style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
      document.getElementById('orb2').style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
      document.getElementById('orb3').style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
    });

    // Nav scroll
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Hero CTA
    document.getElementById('exploreBtn').addEventListener('click', () => {
      document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal, .tl-item');
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), e.target.dataset.delay || 0);
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el, i) => {
      el.dataset.delay = (i % 4) * 80;
      revealObs.observe(el);
    });

    // Bar fill
    const barObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.legacy-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.w + '%';
          });
          barObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.legacy-visual').forEach(el => barObs.observe(el));

    // Quotes
    const quotes = [
      '"Always believe in yourself. Do this and no matter where you are, you will have nothing to fear."',
      '"I would like to make a film to tell children: it is good to be alive."',
      '"The creation of something new is not accomplished by the intellect but by the play instinct."',
      '"We depict hatred, but it is to depict that there are more important things — love and beauty."'
    ];
    let qCurrent = 0;
    const quoteText = document.getElementById('quoteText');
    const qDots = document.querySelectorAll('.q-dot');
    function setQuote(i) {
      quoteText.style.opacity = 0;
      quoteText.style.transform = 'translateY(12px)';
      setTimeout(() => {
        quoteText.textContent = quotes[i];
        quoteText.style.opacity = 1;
        quoteText.style.transform = 'translateY(0)';
      }, 300);
      qDots.forEach(d => d.classList.remove('active'));
      qDots[i].classList.add('active');
      qCurrent = i;
    }
    quoteText.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    qDots.forEach(d => d.addEventListener('click', () => setQuote(+d.dataset.i)));
    setInterval(() => setQuote((qCurrent + 1) % quotes.length), 6000);