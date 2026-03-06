/**
 * ============================================
 * CONTACT.JS — Contact Page JavaScript
 * Suvarna Bhoomi Developers
 * ============================================
 * 
 * Handles:
 * - Contact form validation
 * - Form submission (client-side)
 * - FAQ accordion toggle
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Contact Form Validation ───────────────
  const form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear previous errors
      form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
      form.querySelectorAll('.error-message').forEach(el => el.remove());

      let isValid = true;

      // Validate required fields
      const requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('error');
          const errorEl = document.createElement('p');
          errorEl.className = 'error-message';
          errorEl.textContent = 'This field is required';
          field.parentNode.appendChild(errorEl);
        }
      });

      // Validate email
      const emailField = form.querySelector('[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
          isValid = false;
          emailField.classList.add('error');
          const errorEl = document.createElement('p');
          errorEl.className = 'error-message';
          errorEl.textContent = 'Please enter a valid email address';
          emailField.parentNode.appendChild(errorEl);
        }
      }

      // Validate phone
      const phoneField = form.querySelector('[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        const phoneRegex = /^[+]?[\d\s-]{10,15}$/;
        if (!phoneRegex.test(phoneField.value.trim())) {
          isValid = false;
          phoneField.classList.add('error');
          const errorEl = document.createElement('p');
          errorEl.className = 'error-message';
          errorEl.textContent = 'Please enter a valid phone number';
          phoneField.parentNode.appendChild(errorEl);
        }
      }

      if (isValid) {
        // Submit logic
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
          const originalText = submitBtn.textContent;
          submitBtn.textContent = 'Sending...';
          submitBtn.disabled = true;
          submitBtn.classList.add('opacity-70');

          // Collect Form Data for Web3Forms
          const formData = new FormData(form);
          formData.append('access_key', '813e7ebe-6701-47df-bdcb-8e221aff53df');

          fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
          })
          .then(async (response) => {
            if (response.status == 200) {
              submitBtn.textContent = 'Message Sent! ✓';
              setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-70');
                form.reset();
              }, 4000);
            } else {
              submitBtn.textContent = 'Something went wrong';
              setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-70');
              }, 3000);
            }
          })
          .catch((error) => {
            submitBtn.textContent = 'Check your connection';
            setTimeout(() => {
              submitBtn.textContent = originalText;
              submitBtn.disabled = false;
              submitBtn.classList.remove('opacity-70');
            }, 3000);
          });
        }
      }
    });

    // Real-time field validation
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => {
        field.classList.remove('error');
        const errorMsg = field.parentNode.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
      });
    });
  }

  // ── FAQ Accordion ─────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        
        // Close all other items
        faqItems.forEach(other => {
          if (other !== item) other.classList.remove('open');
        });

        // Toggle current item
        item.classList.toggle('open', !isOpen);
      });
    }
  });

});
