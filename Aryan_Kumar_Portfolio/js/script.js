/**
 * Aryan Kumar Portfolio - Modern Kinetic Script
 * Animated Canvas, Typewriter, Mobile Navigation, and Micro-interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Animated Interactive Background Canvas
     ========================================================================== */
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = window.innerWidth < 768 ? 35 : 65;

    const mouse = {
      x: -9999,
      y: -9999,
      radius: 120
    };

    function initCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = [];

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 2 + 1,
          baseAlpha: Math.random() * 0.4 + 0.2,
          color: Math.random() > 0.5 ? '#38BDF8' : (Math.random() > 0.3 ? '#0EA5E9' : (Math.random() > 0.15 ? '#2563EB' : '#7DD3FC'))
        });
      }
    }

    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Connect particles
      const maxDistance = 110;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            const isAmber = particles[i].color === '#F59E0B' || particles[j].color === '#F59E0B' || particles[i].color === '#FCD34D' || particles[j].color === '#FCD34D';
            ctx.strokeStyle = '#38BDF8';
            ctx.globalAlpha = (1 - dist / maxDistance) * 0.22;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Mouse interaction
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = '#38BDF8';
          ctx.globalAlpha = (1 - mdist / mouse.radius) * 0.4;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Update & Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.baseAlpha;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.globalAlpha = 1.0;
      requestAnimationFrame(renderCanvas);
    }

    window.addEventListener('resize', initCanvas);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    // Touch interaction for mobile preview
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    initCanvas();
    renderCanvas();
  }

  /* ==========================================================================
     2. Typewriter Effect
     ========================================================================== */
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const words = [
      'Fresher Software Developer',
      'Full-Stack Web Apps',
      'JavaScript & React',
      'SQL & Databases',
      'Collaborative Projects'
    ];
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeDelay = 110;

    function typeLoop() {
      const currentWord = words[wordIdx];

      if (isDeleting) {
        typewriterEl.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
        typeDelay = 50;
      } else {
        typewriterEl.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
        typeDelay = 100;
      }

      if (!isDeleting && charIdx === currentWord.length) {
        typeDelay = 1800; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        typeDelay = 400; // Pause before next word
      }

      setTimeout(typeLoop, typeDelay);
    }

    typeLoop();
  }

  /* ==========================================================================
     3. Mobile Menu Navigation
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinkItems.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && navLinks.classList.contains('open')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }

  /* ==========================================================================
     4. Navbar Scroll Effect & ScrollSpy
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Add glass background on scroll
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // ScrollSpy active link update
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });

    // Scroll To Top Button toggle
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  });

  /* ==========================================================================
     5. Scroll To Top Button Click
     ========================================================================== */
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     6. Animated Number Counters
     ========================================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function runStatsAnimation() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      let count = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          stat.textContent = target;
          clearInterval(timer);
        } else {
          stat.textContent = count;
        }
      }, 35);
    });
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animatedStats) {
        animatedStats = true;
        runStatsAnimation();
      }
    });
  }, { threshold: 0.3 });

  const heroSection = document.getElementById('hero');
  if (heroSection) {
    observer.observe(heroSection);
  }

  /* ==========================================================================
     6b. Scroll-Triggered Kinetic Floating Entrance for Project Cards (Once Only)
     ========================================================================== */
  const entranceProjectCards = document.querySelectorAll('.projects-grid .project-card');

  if (entranceProjectCards.length > 0 && 'IntersectionObserver' in window) {
    const projectObserver = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animate into view once per page load
          entry.target.classList.add('in-view');
          // Stop observing so the entrance animation never resets or re-triggers
          observerInstance.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    entranceProjectCards.forEach(card => {
      projectObserver.observe(card);
    });
  } else {
    entranceProjectCards.forEach(card => card.classList.add('in-view'));
  }

  /* ==========================================================================
     7. Interactive 3D Card Hover Effect
     ========================================================================== */
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return; // Skip on mobile for performance
      if (card.classList.contains('project-card') && !card.classList.contains('in-view')) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ==========================================================================
     8. Direct Email Contact Form Handler
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const btnSubmitText = document.getElementById('btnSubmitText');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      btnSubmitText.textContent = 'Redirecting to Email...';

      const destinationEmail = 'Aryankumar161104@gmail.com';
      const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
      const mailBody = encodeURIComponent(
        `Hi Aryan,\n\nI reached out via your portfolio website:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}\n\nBest regards,\n${name}`
      );

      const mailtoLink = `mailto:${destinationEmail}?subject=${mailSubject}&body=${mailBody}`;

      // Open email client with pre-filled details
      window.location.href = mailtoLink;

      setTimeout(() => {
        btnSubmitText.textContent = 'Message Prepared!';
        formStatus.textContent = '✨ Email app opened! Your message is ready to send to Aryankumar161104@gmail.com.';
        formStatus.className = 'form-status success';
        contactForm.reset();

        setTimeout(() => {
          btnSubmitText.textContent = 'Send Directly to My Email';
          formStatus.textContent = '';
        }, 5000);
      }, 700);
    });
  }

  /* ==========================================================================
     9. iOS Frosted Glass Project Modal Sheet Handler
     ========================================================================== */
  const projectModal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalDismissBtn = document.getElementById('modalDismissBtn');
  const modalImg = document.getElementById('modalImg');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTags = document.getElementById('modalTags');
  const modalContactBtn = document.getElementById('modalContactBtn');

  const projectsData = {
    '1': {
      title: 'Software for Checking Current Weather Data of Cities',
      badge: 'Weather & Live Data',
      img: 'assets/projects/weather-app.jpg',
      desc: 'SkyView Weather is an advanced meteorological software application designed for monitoring real-time weather data of global cities. Features dark-mode glassmorphic telemetry, live hourly temperature trend graphs, 7-day multi-city forecasts, and precision metrics for humidity, UV index, wind speed, visibility, and barometric pressure.',
      tags: ['JavaScript', 'Weather API', 'Live Telemetry', 'Glassmorphic UI', 'Data Visualization', 'Responsive Architecture']
    },
    '2': {
      title: 'AI Powered Mobile Banking Fraud Detection',
      badge: 'AI & Mobile Banking',
      img: 'assets/projects/banking-fraud-app.jpg',
      desc: 'Intelligent mobile banking application engineered to monitor financial transactions in real time with an immersive modern 3D UI. Employs advanced machine learning models to detect anomalous spending, calculate real-time fraud risk scores, and prevent fraudulent banking activities.',
      tags: ['Python', 'Machine Learning', 'AI Security', 'Mobile UI/UX', 'Real-Time Fraud Detection', 'MySQL']
    },
    '3': {
      title: 'E-Commerce Product Page with Cart & Payment Integration',
      badge: 'E-Commerce & Payments',
      img: 'assets/projects/ecommerce-app.jpg',
      desc: 'CloudMart is a high-performance e-commerce platform engineered with an interactive product showcase, instant multi-item cart management, responsive categories, and seamless checkout with payment gateway integration. Optimized for blazing-fast mobile and desktop shopping experiences.',
      tags: ['JavaScript', 'Cart Management', 'Payment Gateway Integration', 'HTML5 & Modern CSS', 'REST API', 'Mobile UX']
    },
    '4': {
      title: 'Real-Time Chat Application',
      badge: 'WebSockets & Real-Time',
      img: 'assets/projects/chat-app.jpg',
      desc: 'Enterprise-grade real-time messaging application engineered for instant, low-latency communication. Powered by WebRTC peer session architecture, end-to-end encrypted session negotiation, active presence indicators, group channel management, and robust access governance.',
      tags: ['WebRTC', 'WebSockets', 'Real-Time Messaging', 'Node.js', 'Encryption & Security', 'Modern UI/UX']
    }
  };

  function openProjectModal(projectId) {
    const data = projectsData[projectId];
    if (!data || !projectModal) return;

    modalTitle.textContent = data.title;
    modalBadge.textContent = data.badge;
    modalImg.src = data.img;
    modalImg.alt = data.title;
    modalDesc.textContent = data.desc;

    // Set custom focal framing for modal image
    if (projectId === '3') {
      modalImg.style.objectPosition = 'center 46%';
    } else if (projectId === '2') {
      modalImg.style.objectPosition = 'center 18%';
    } else if (projectId === '4') {
      modalImg.style.objectPosition = 'center 20%';
    } else {
      modalImg.style.objectPosition = 'center center';
    }

    // Render tags
    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Open on card or button click
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
      const projectId = card.getAttribute('data-project');
      if (projectId) {
        openProjectModal(projectId);
      }
    });
  });

  const openModalBtns = document.querySelectorAll('.open-project-btn');
  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projectId = btn.getAttribute('data-project');
      if (projectId) {
        openProjectModal(projectId);
      }
    });
  });

  // Close triggers
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);
  if (modalContactBtn) {
    modalContactBtn.addEventListener('click', () => {
      closeProjectModal();
    });
  }

  // Close on backdrop click (click outside sheet)
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
      closeProjectModal();
    }
  });

  /* ==========================================================================
     11. iOS Resume Modal & Tap-To-Open System
     ========================================================================== */
  const resumeModal = document.getElementById('resumeModal');
  const closeResumeModalBtn = document.getElementById('closeResumeModalBtn');
  const modalResumeIframe = document.getElementById('modalResumeIframe');
  const triggerResumeOpen = document.getElementById('triggerResumeOpen');
  const tapOpenResumeBtn = document.getElementById('tapOpenResumeBtn');
  const heroResumeBtn = document.getElementById('heroResumeBtn');
  const navResumeBtn = document.getElementById('navResumeBtn');
  const resumeInPageBox = document.getElementById('resumeInPageBox');
  const closeInPageResumeBtn = document.getElementById('closeInPageResumeBtn');
  const btnViewDigital = document.getElementById('btnViewDigital');
  const btnViewPdf = document.getElementById('btnViewPdf');
  const resumeDigitalView = document.getElementById('resumeDigitalView');
  const resumePdfView = document.getElementById('resumePdfView');

  // Resume Modal View Switcher (Digital CV vs Raw PDF)
  if (btnViewDigital && btnViewPdf && resumeDigitalView && resumePdfView) {
    btnViewDigital.addEventListener('click', () => {
      btnViewDigital.classList.add('active');
      btnViewPdf.classList.remove('active');
      resumeDigitalView.style.display = 'block';
      resumePdfView.style.display = 'none';
    });

    btnViewPdf.addEventListener('click', () => {
      btnViewPdf.classList.add('active');
      btnViewDigital.classList.remove('active');
      resumeDigitalView.style.display = 'none';
      resumePdfView.style.display = 'block';
      if (modalResumeIframe && (!modalResumeIframe.src || modalResumeIframe.src.indexOf('Aryan_Kumar_Resume.pdf') === -1)) {
        modalResumeIframe.src = 'assets/Aryan_Kumar_Resume.pdf#view=FitH';
      }
    });
  }

  function openResumeModal() {
    if (!resumeModal) return;
    // Always default to instant, 100% visible digital view
    if (btnViewDigital && btnViewPdf && resumeDigitalView && resumePdfView) {
      btnViewDigital.classList.add('active');
      btnViewPdf.classList.remove('active');
      resumeDigitalView.style.display = 'block';
      resumePdfView.style.display = 'none';
    }
    resumeModal.classList.add('active');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove('active');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Open modal on tap from hero button or nav
  if (heroResumeBtn) {
    heroResumeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  }

  if (navResumeBtn) {
    navResumeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  }

  if (triggerResumeOpen) {
    triggerResumeOpen.addEventListener('click', openResumeModal);
    triggerResumeOpen.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openResumeModal();
      }
    });
  }

  if (tapOpenResumeBtn) {
    tapOpenResumeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openResumeModal();
    });
  }

  // Close modal
  if (closeResumeModalBtn) {
    closeResumeModalBtn.addEventListener('click', closeResumeModal);
  }

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeResumeModal();
      }
    });
  }

  // Close on Escape key for resume modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal && resumeModal.classList.contains('active')) {
      closeResumeModal();
    }
  });

  // In-page close handler
  if (closeInPageResumeBtn && resumeInPageBox) {
    closeInPageResumeBtn.addEventListener('click', () => {
      resumeInPageBox.classList.remove('active');
    });
  }

  /* ==========================================================================
     12. Universal Multi-Certificate Modal System (Google, Oracle SQL, SEBI)
     ========================================================================== */
  function setupCertModal(modalId, triggerIds, closeBtnId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    function openModal() {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggerIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          openModal();
        });
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
          }
        });
      }
    });

    const closeBtn = document.getElementById(closeBtnId);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // 1. Google for Developers & EduSkills AI-ML Modal
  setupCertModal('certModalGoogle', ['openGoogleCertBtn', 'btnGoogleCertPreview', 'googleCertWidget', 'openCppCertBtn', 'btnCppCertPreview', 'cppCertWidget'], 'closeGoogleCertModalBtn');

  // 2. Oracle Academy SQL Database Programming Modal
  setupCertModal('certModal', ['openCertBtn', 'btnCertPreview', 'skillsSqlCertBtn', 'sqlCertWidget'], 'closeCertModalBtn');

  // 3. SEBI & NISM Financial Literacy Modal
  setupCertModal('certModalSebi', ['openSebiCertBtn', 'btnSebiCertPreview', 'sebiCertWidget'], 'closeSebiCertModalBtn');

  // Link revolving SQL satellite item to SQL Modal
  const sqlOrbitItem = document.querySelector('.revolving-skill-item[data-index="3"]');
  if (sqlOrbitItem) {
    sqlOrbitItem.addEventListener('click', () => {
      const modal = document.getElementById('certModal');
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
    sqlOrbitItem.setAttribute('title', 'Click to preview Oracle SQL Certificate');
  }

  /* ==========================================================================
     14. Interactive Revolving Skills Sphere & Orbit Engine
     ========================================================================== */
  const skillsOrbitStage = document.getElementById('skillsOrbitStage');
  const revolvingSkillItems = skillsOrbitStage ? Array.from(skillsOrbitStage.querySelectorAll('.revolving-skill-item')) : [];

  if (skillsOrbitStage && revolvingSkillItems.length > 0) {
    let orbitAngle = 0;
    const baseSpeed = 0.0055; // Smooth continuous revolving speed
    let targetSpeed = baseSpeed;
    let currentSpeed = baseSpeed;

    // Slow down smoothly when cursor moves over orbit stage so skills are easy to inspect
    skillsOrbitStage.addEventListener('mouseenter', () => {
      targetSpeed = 0.0016;
    });

    skillsOrbitStage.addEventListener('mouseleave', () => {
      targetSpeed = baseSpeed;
    });

    function updateSkillsOrbit() {
      // Smooth speed interpolation
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      orbitAngle += currentSpeed;

      const stageRect = skillsOrbitStage.getBoundingClientRect();
      const stageW = stageRect.width || 800;
      const stageH = skillsOrbitStage.clientHeight || stageRect.height || 480;

      // Elliptical radii proportional to box dimensions
      const rx = Math.min(stageW * 0.38, 360);
      const ry = Math.min(stageH * 0.30, 135);
      const cx = stageW / 2;
      const cy = stageH / 2;

      const total = revolvingSkillItems.length;
      revolvingSkillItems.forEach((item, idx) => {
        // Uniform circular distribution
        const angle = orbitAngle + (idx * ((2 * Math.PI) / total));

        // Calculate 2D position on orbit
        const itemW = item.offsetWidth || 160;
        const itemH = item.offsetHeight || 42;
        const x = cx + rx * Math.cos(angle) - (itemW / 2);
        const y = cy + ry * Math.sin(angle) - (itemH / 2);

        // Sinusoidal depth: foreground items are larger, brighter, and on top
        const depthSin = Math.sin(angle); // -1 (back) to +1 (front)
        const depthNorm = (depthSin + 1) / 2; // 0 to 1

        const scale = 0.82 + (depthNorm * 0.24); // 0.82 back, 1.06 front
        const opacity = 0.65 + (depthNorm * 0.35); // 0.65 back, 1.0 front
        const zIndex = depthSin > 0 ? 25 : 4;

        item.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0px) scale(${scale.toFixed(3)})`;
        item.style.zIndex = zIndex;
        item.style.opacity = opacity.toFixed(2);
      });

      requestAnimationFrame(updateSkillsOrbit);
    }

    requestAnimationFrame(updateSkillsOrbit);

    // Intelligent Category Pills Filter
    const skillPills = document.querySelectorAll('.skill-cat-pill');
    if (skillPills.length > 0) {
      skillPills.forEach(pill => {
        pill.addEventListener('click', () => {
          skillPills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');

          const pillText = pill.textContent.toLowerCase();
          let targetCat = 'all';
          if (pillText.includes('frontend')) targetCat = 'frontend';
          else if (pillText.includes('backend')) targetCat = 'backend';
          else if (pillText.includes('database') || pillText.includes('cloud')) targetCat = 'database';

          revolvingSkillItems.forEach(item => {
            const itemCat = item.getAttribute('data-category');
            if (targetCat === 'all' || itemCat === targetCat) {
              item.style.opacity = '1';
              item.style.filter = 'none';
              item.style.borderColor = 'rgba(34, 197, 94, 0.4)';
            } else {
              item.style.opacity = '0.35';
              item.style.filter = 'grayscale(60%)';
              item.style.borderColor = 'rgba(34, 197, 94, 0.1)';
            }
          });
        });
      });
    }
  }

  /* ==========================================================================
     15. Reading Scroll Progress Bar & Copy Email Toast Helper
     ========================================================================== */
  // Top scroll progress bar
  const scrollProgressBar = document.getElementById('scrollProgress');
  if (scrollProgressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgressBar.style.width = scrollPercent.toFixed(1) + '%';
    }, { passive: true });
  }

  // Toast Notification function
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastNotification) return;
    if (toastMessage) toastMessage.textContent = msg;
    toastNotification.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3200);
  }

  // Copy email click handler
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailChannelCard = document.getElementById('emailChannelCard');
  if (copyEmailBtn && emailChannelCard) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = 'Aryankumar161104@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast('📋 Copied Aryankumar161104@gmail.com to clipboard!');
        }).catch(() => {
          window.location.href = 'mailto:' + email;
        });
      } else {
        window.location.href = 'mailto:' + email;
      }
    });
  }

});

