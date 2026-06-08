document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Navigation Scroll Effects & Sticky Header
  // ==========================================
  const header = document.getElementById('mainHeader');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    updateActiveNavLink();
  });

  // Active Link Highlighting on Scroll
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  function updateActiveNavLink() {
    let currentId = '';
    const scrollPosition = window.scrollY + 160; // Offset for header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  // ==========================================
  // 2. Mobile Sidebar Navigation Drawer
  // ==========================================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileSidebar = document.getElementById('mobileSidebar');
  const mobileSidebarClose = document.getElementById('mobileSidebarClose');
  const mobileSidebarLinks = document.querySelectorAll('.mobile-sidebar-link');

  mobileToggle.addEventListener('click', () => {
    mobileSidebar.classList.add('active');
  });

  function closeMobileSidebar() {
    mobileSidebar.classList.remove('active');
  }

  mobileSidebarClose.addEventListener('click', closeMobileSidebar);
  
  mobileSidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Highlight clicked link
      mobileSidebarLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      closeMobileSidebar();
    });
  });

  // Close sidebar on clicking outside
  document.addEventListener('click', (e) => {
    if (mobileSidebar.classList.contains('active') && 
        !mobileSidebar.contains(e.target) && 
        !mobileToggle.contains(e.target)) {
      closeMobileSidebar();
    }
  });

  // ==========================================
  // 3. Flavor Journey - Regional Card Selector
  // ==========================================
  const tabButtons = document.querySelectorAll('.journey-tab-btn');
  const regionalCards = document.querySelectorAll('.journey-card');
  const journeyContentWrapper = document.getElementById('journeyContent');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const region = btn.getAttribute('data-region');
      
      // Deactivate all buttons & cards
      tabButtons.forEach(t => t.classList.remove('active'));
      regionalCards.forEach(c => c.classList.remove('active'));
      
      // Activate target
      btn.classList.add('active');
      
      const targetCard = document.getElementById(`card-${region}`);
      if (targetCard) {
        targetCard.classList.add('active');
      }
      
      // Change background shadow and styling of content wrapper depending on active region
      journeyContentWrapper.style.borderColor = `var(--${getRegionColorVar(region)})`;
      journeyContentWrapper.style.boxShadow = `0 15px 35px rgba(var(--${getRegionColorVar(region)}-hsl), 0.15)`;
    });
  });

  function getRegionColorVar(region) {
    switch (region) {
      case 'baja': return 'turquoise';
      case 'oaxaca': return 'sunset-orange';
      case 'yucatan': return 'coral-red';
      case 'cdmx': return 'deep-teal';
      case 'jalisco': return 'lime-green';
      default: return 'warm-sand';
    }
  }

  // ==========================================
  // 4. Cocktail Bar Interactive Showcase
  // ==========================================
  const cocktailItems = document.querySelectorAll('.cocktail-item');
  const showcaseImg = document.getElementById('showcaseImg');
  const showcaseTitle = document.getElementById('showcaseTitle');
  const showcaseDesc = document.getElementById('showcaseDesc');

  cocktailItems.forEach(item => {
    item.addEventListener('click', () => {
      // Toggle active states
      cocktailItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      // Retrieve details
      const imgUrl = item.getAttribute('data-img');
      const title = item.getAttribute('data-title');
      const desc = item.getAttribute('data-desc');
      
      // Fade out image & update content
      showcaseImg.style.opacity = '0.3';
      setTimeout(() => {
        showcaseImg.src = imgUrl;
        showcaseTitle.textContent = title;
        showcaseDesc.textContent = desc;
        showcaseImg.style.opacity = '1';
      }, 300);
    });
  });

  // ==========================================
  // 5. Why Guests Love Casa Sol (Animated Counters)
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsSection = document.getElementById('stats');
  let countersAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        animateCounters();
        countersAnimated = true;
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  function animateCounters() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const duration = 2000; // 2 seconds
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;
      
      // Determine increment size based on targets (speed optimization)
      const increment = target > 1000 ? Math.ceil(target / 100) : 1;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target.toLocaleString() + (target === 20 ? '+' : (target === 50000 ? '+' : '+'));
          clearInterval(timer);
        } else {
          stat.textContent = current.toLocaleString();
        }
      }, Math.max(stepTime, 20));
    });
  }

  // ==========================================
  // 6. Accordions (Fiesta Nights & FAQ)
  // ==========================================
  
  // Fiesta Nights Accordion
  const eventItems = document.querySelectorAll('.event-accordion-item');
  eventItems.forEach(item => {
    const headerEl = item.querySelector('.event-accordion-header');
    headerEl.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      eventItems.forEach(i => i.classList.remove('active'));
      
      // Toggle clicked
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const headerEl = item.querySelector('.faq-header');
    headerEl.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Toggle active class on target item
      faqItems.forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ==========================================
  // 7. Scroll-Triggered Reveal Animations
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Reveal only once
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // 8. Reservation Form & Success Modal Flow
  // ==========================================
  const resForm = document.getElementById('resForm');
  const resModalOverlay = document.getElementById('resModalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  
  // Set default reservation date to tomorrow
  const resDateInput = document.getElementById('resDate');
  if (resDateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    resDateInput.value = `${yyyy}-${mm}-${dd}`;
    resDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Gather inputs
      const name = document.getElementById('resName').value;
      const guests = document.getElementById('resGuests').value;
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;
      const occasion = document.getElementById('resOccasion').value;
      
      // Customize Modal Message based on occasion
      const modalTitle = document.getElementById('modalTitle');
      const modalMessage = document.getElementById('modalMessage');
      
      modalTitle.textContent = `Table Reserved, ${name.split(' ')[0]}!`;
      
      let occasionText = '';
      if (occasion === 'birthday') occasionText = ' Happy Birthday celebration prep is on!';
      else if (occasion === 'anniversary') occasionText = ' We will make your anniversary special.';
      else if (occasion === 'date') occasionText = ' A cozy table for two is ready for you.';
      
      modalMessage.innerHTML = `We have confirmed a table for <strong>${guests} guests</strong> on <strong>${date}</strong> at <strong>${time}</strong>.${occasionText}<br><br>A confirmation text has been sent to your mobile. We look forward to celebrating with you!`;
      
      // Activate Modal
      resModalOverlay.classList.add('active');
      resForm.reset();
      
      // Keep date input preset
      if (resDateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        resDateInput.value = `${yyyy}-${mm}-${dd}`;
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      resModalOverlay.classList.remove('active');
    });
  }

  resModalOverlay.addEventListener('click', (e) => {
    if (e.target === resModalOverlay) {
      resModalOverlay.classList.remove('active');
    }
  });

  // ==========================================
  // 9. Newsletter Form Submission Handling
  // ==========================================
  const newsForm = document.getElementById('newsForm');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsForm.querySelector('.newsletter-input');
      const email = input.value;
      
      // Simple feedback simulation
      alert(`Hola! Thank you for subscribing. We have registered ${email} for exclusive Casa Sol party updates!`);
      newsForm.reset();
    });
  }
});
