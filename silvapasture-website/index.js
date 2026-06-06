document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================
     MOBILE MENU TOGGLE
     ========================================== */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .btn-nav-reserve');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileToggle.classList.toggle('open');
      
      // Animate burger menu
      const spans = mobileToggle.querySelectorAll('span');
      if (mobileToggle.classList.contains('open')) {
        spans[0].style.transform = 'translateY(8px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-8px) rotate(-45deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('open');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  /* ==========================================
     SCROLL REVEAL ANIMATIONS
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================
     INTERACTIVE RESOURCE CALCULATOR
     ========================================== */
  const gheeSlider = document.getElementById('ghee-slider');
  const gheeValue = document.getElementById('ghee-value');
  const resCows = document.getElementById('res-cows');
  const resDistance = document.getElementById('res-distance');
  const resMilk = document.getElementById('res-milk');
  const resDays = document.getElementById('res-days');
  const calcNoteQty = document.getElementById('calc-note-qty');
  const calcNoteDays = document.getElementById('calc-note-days');

  if (gheeSlider) {
    const updateCalculator = () => {
      const qty = parseFloat(gheeSlider.value);
      
      // Update displays
      gheeValue.textContent = qty.toFixed(1);
      calcNoteQty.textContent = `${qty.toFixed(1)} kg`;
      
      // Calculations
      // Narrative notes:
      // ~100 cows in total.
      // 15-16 km walking distance per day.
      // ~25-30 liters of milk per day.
      // ~1 kg of ghee per day.
      const daysNeeded = Math.ceil(qty / 1.0);
      const milkNeeded = Math.round(qty * 28); // 25-30 liters per kg
      const distanceTravelled = Math.round(qty * 15.5); // 15-16 km per day

      // Update output tiles with transition effects
      animateCounter(resDays, daysNeeded);
      animateCounter(resMilk, milkNeeded);
      animateCounter(resDistance, distanceTravelled);
      // Cows remains 100 since it is the fixed herd size
      resCows.textContent = "100";
      
      calcNoteDays.textContent = `${daysNeeded} day${daysNeeded > 1 ? 's' : ''}`;
    };

    gheeSlider.addEventListener('input', updateCalculator);
    // Initial run
    updateCalculator();
  }

  // Counter helper function
  function animateCounter(element, targetValue) {
    const startValue = parseInt(element.textContent) || 0;
    if (startValue === targetValue) return;
    
    const duration = 400; // ms
    const startTime = performance.now();
    
    const run = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.round(startValue + (targetValue - startValue) * easeProgress);
      
      element.textContent = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(run);
      }
    };
    
    requestAnimationFrame(run);
  }

  /* ==========================================
     RESERVATION BOOKING FORM
     ========================================== */
  const bookingForm = document.getElementById('booking-form');
  const successReceipt = document.getElementById('success-receipt');
  const btnResetForm = document.getElementById('btn-reset-form');

  if (bookingForm && successReceipt) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get values
      const name = document.getElementById('user-name').value;
      const email = document.getElementById('user-email').value;
      const qty = document.getElementById('reserve-qty').value;
      const village = document.getElementById('user-village').value;
      
      // Generate unique batch info
      const randomId = Math.floor(1000 + Math.random() * 9000);
      const batchId = `#SP-${village.substring(0,2).toUpperCase()}-${randomId}`;
      const dispatchDays = Math.ceil(parseFloat(qty) * 12); // ~12 days wait per kg due to queues

      // Populate receipt
      document.getElementById('rec-name').textContent = name;
      document.getElementById('rec-qty').textContent = `${qty} kg`;
      document.getElementById('rec-village').textContent = `${village} Forest Buffers`;
      document.getElementById('rec-batch').textContent = batchId;
      document.getElementById('rec-date').textContent = `~${dispatchDays} Days`;

      // Transition views
      bookingForm.classList.add('hidden');
      successReceipt.classList.remove('hidden');
    });

    if (btnResetForm) {
      btnResetForm.addEventListener('click', () => {
        bookingForm.reset();
        successReceipt.classList.add('hidden');
        bookingForm.classList.remove('hidden');
      });
    }
  }
});
