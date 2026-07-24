document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Menu Toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      const icon = hamburgerBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });
  }

  // Active Nav Link highlighting
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('click', function() {
      links.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    });
  });

  // 2. Food Category Filtering
  const tabBtns = document.querySelectorAll('.tab-btn');
  const foodCards = document.querySelectorAll('.food-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-category');
      foodCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 3. Counter Animation for Story Section
  const storySection = document.querySelector('.story-section');
  const counters = document.querySelectorAll('.counter');
  let hasAnimated = false;

  if (storySection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
          counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const updateCount = () => {
              if (count < target) {
                count++;
                counter.innerText = count;
                setTimeout(updateCount, 150);
              } else {
                counter.innerText = target;
              }
            };
            updateCount();
          });
          hasAnimated = true;
        }
      });
    }, { threshold: 0.3 });

    observer.observe(storySection);
  }

  // 4. Modal Popup Handling
  const orderModal = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const checkoutForm = document.getElementById('checkoutForm');

  window.openOrderModal = function() {
    if (orderModal) orderModal.classList.add('active');
  };

  function closeModal() {
    if (orderModal) orderModal.classList.remove('active');
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (orderModal) {
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) closeModal();
    });
  }

  // 5. Form Submit -> Clear Data & Alert
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      alert('Aapka order successfully confirm ho gaya hai! Thank you.');

      // Resets all input fields to empty
      checkoutForm.reset();

      // Reset default city
      const cityInput = document.getElementById('cityName');
      if (cityInput) cityInput.value = "Karachi";

      closeModal();
    });
  }

  // 6. Newsletter Submit
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = document.getElementById('newsletterStatus');
      if (status) {
        status.textContent = "Subscribed successfully!";
        status.style.color = "#4caf50";
        newsletterForm.reset();
        setTimeout(() => { status.textContent = ""; }, 3000);
      }
    });
  }

  // Current Year in Footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});