// Navbar Auto-hide on scroll
let lastScrollTop = 0;
const navbar = document.getElementById("navbar");
const navbarHeight = navbar.offsetHeight;
const scrollThreshold = 10;

window.addEventListener("scroll", () => {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (Math.abs(scrollTop - lastScrollTop) < scrollThreshold) {
    return;
  }

  if (scrollTop > lastScrollTop && scrollTop > navbarHeight) {
    // Scrolling down
    navbar.classList.add("hidden");
  } else {
    // Scrolling up
    navbar.classList.remove("hidden");
  }

  lastScrollTop = scrollTop;
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking a link
const navLinks = navMenu.querySelectorAll("a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});
document.getElementById("waForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil data dari form
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  // Nomor WhatsApp tujuan (GANTI)
  const targetWA = "6288287463351"; // tanpa +

  // Label layanan
  const serviceLabel = {
    desain: "Jasa Desain",
    website: "Jasa Pembuatan Website",
    both: "Konsultasi",
    other: "Lainnya",
  };

  // Format pesan
  const text = `Halo, saya ingin menghubungi Anda. 


Nama Lengkap: ${name}
Email: ${email}
No WhatsApp: ${whatsapp}
Pilihan Layanan: ${serviceLabel[service]}

Pesan:
${message}
`;

  // Encode & redirect ke WhatsApp
  const waUrl = `https://wa.me/${targetWA}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, "_blank");
});
// Testimonials Slider
const testimonialsContainer = document.getElementById("testimonialsContainer");
const testimonialCards =
  testimonialsContainer.querySelectorAll(".testimonial-card");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sliderDots = document.getElementById("sliderDots");

let currentSlide = 0;
const totalSlides = testimonialCards.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("div");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(i));
  sliderDots.appendChild(dot);
}

const dots = sliderDots.querySelectorAll(".dot");

function showSlide(n) {
  testimonialCards.forEach((card) => card.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = (n + totalSlides) % totalSlides;

  testimonialCards[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function goToSlide(n) {
  showSlide(n);
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

// Auto-advance slides
let autoSlideInterval = setInterval(nextSlide, 5000);

// Pause auto-advance on hover
testimonialsContainer.addEventListener("mouseenter", () => {
  clearInterval(autoSlideInterval);
});

testimonialsContainer.addEventListener("mouseleave", () => {
  autoSlideInterval = setInterval(nextSlide, 5000);
});

// Initialize first slide
showSlide(0);

// Countdown Timer
function updateCountdown() {
  // Set target date (5 days from now for demo)
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 5);
  targetDate.setHours(12, 0, 0, 0);

  const now = new Date().getTime();
  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0"
  );
  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0"
  );
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - navbarHeight;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Add scroll-based animations (simple fade-in)
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll(
  ".package-card, .benefit-card, .testimonial-card"
);
animatedElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Contact Form Validation and Submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Reset previous errors
    clearErrors();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Validation
    let isValid = true;

    if (name.length < 2) {
      showError("name", "Nama harus minimal 2 karakter");
      isValid = false;
    }

    if (!isValidEmail(email)) {
      showError("email", "Email tidak valid");
      isValid = false;
    }

    if (!isValidPhone(phone)) {
      showError("phone", "Nomor WhatsApp tidak valid");
      isValid = false;
    }

    if (!service) {
      showError("service", "Pilih layanan yang dibutuhkan");
      isValid = false;
    }

    if (message.length < 10) {
      showError("message", "Pesan harus minimal 10 karakter");
      isValid = false;
    }

    if (isValid) {
      // Form is valid, show success message
      showFormMessage(
        "success",
        "Pesan Anda berhasil dikirim! Kami akan menghubungi Anda segera."
      );

      // Reset form
      contactForm.reset();

      // Optional: Redirect to WhatsApp
      setTimeout(() => {
        const waMessage = encodeURIComponent(
          `Halo Phensyiel!\n\nNama: ${name}\nEmail: ${email}\nLayanan: ${service}\n\nPesan: ${message}`
        );
        window.open(`https://wa.me/6281234567890?text=${waMessage}`, "_blank");
      }, 1500);
    } else {
      showFormMessage("error", "Mohon lengkapi form dengan benar");
    }
  });

  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + "Error");

    field.classList.add("error");
    errorElement.textContent = message;
    errorElement.classList.add("show");
  }

  function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    const errorFields = document.querySelectorAll(".error");

    errorMessages.forEach((msg) => {
      msg.classList.remove("show");
      msg.textContent = "";
    });

    errorFields.forEach((field) => {
      field.classList.remove("error");
    });

    // Clear form message
    const formMessage = document.getElementById("formMessage");
    formMessage.classList.remove("success", "error");
    formMessage.style.display = "none";
  }

  function showFormMessage(type, message) {
    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = "block";
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function isValidPhone(phone) {
    // Allow formats: +62xxx, 08xx, 628xx
    const phoneRegex = /^(\+62|62|0)[0-9]{9,12}$/;
    return phoneRegex.test(phone.replace(/[-\s]/g, ""));
  }
}

// Form Validation and Submission
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const successMessage = document.getElementById("successMessage");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      // Clear previous errors
      clearErrors();

      // Validate form
      let isValid = true;
      const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        whatsapp: document.getElementById("whatsapp").value.trim(),
        service: document.getElementById("service").value,
        message: document.getElementById("message").value.trim(),
      };

      // Validate name
      if (formData.name === "") {
        showError("name", "Nama harus diisi");
        isValid = false;
      } else if (formData.name.length < 3) {
        showError("name", "Nama minimal 3 karakter");
        isValid = false;
      }

      // Validate email
      if (formData.email === "") {
        showError("email", "Email harus diisi");
        isValid = false;
      } else if (!isValidEmail(formData.email)) {
        showError("email", "Format email tidak valid");
        isValid = false;
      }

      // Validate WhatsApp
      if (formData.whatsapp === "") {
        showError("whatsapp", "Nomor WhatsApp harus diisi");
        isValid = false;
      } else if (!isValidPhone(formData.whatsapp)) {
        showError("whatsapp", "Format nomor tidak valid");
        isValid = false;
      }

      // Validate service
      if (formData.service === "") {
        showError("service", "Pilih salah satu layanan");
        isValid = false;
      }

      // Validate message
      if (formData.message === "") {
        showError("message", "Pesan harus diisi");
        isValid = false;
      } else if (formData.message.length < 10) {
        showError("message", "Pesan minimal 10 karakter");
        isValid = false;
      }

      if (isValid) {
        // Show success message
        contactForm.style.display = "none";
        successMessage.style.display = "block";

        // Log form data (in production, send to server)
        console.log("[v0] Form submitted:", formData);

        // Optional: Send to WhatsApp
        setTimeout(() => {
          const whatsappMessage = `Halo Phensyiel,%0A%0ANama: ${formData.name}%0AEmail: ${formData.email}%0ALayanan: ${formData.service}%0A%0APesan:%0A${formData.message}`;
          window.open(
            `https://wa.me/6281234567890?text=${whatsappMessage}`,
            "_blank"
          );
        }, 1500);

        // Reset form after 5 seconds
        setTimeout(() => {
          contactForm.reset();
          contactForm.style.display = "flex";
          successMessage.style.display = "none";
        }, 5000);
      }
    });
  }

  // Helper functions
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + "Error");

    if (field && errorElement) {
      field.classList.add("error");
      errorElement.textContent = message;
      errorElement.classList.add("active");
    }
  }

  function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    const errorFields = document.querySelectorAll(".error");

    errorMessages.forEach((error) => {
      error.classList.remove("active");
      error.textContent = "";
    });

    errorFields.forEach((field) => {
      field.classList.remove("error");
    });
  }

  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  function isValidPhone(phone) {
    const phoneRegex = /^(\+62|62|0)[0-9]{9,13}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  
  // Scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe animated elements
  const animatedElements = document.querySelectorAll(
    ".contact-card, .trust-item, .chat-bubble"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});

// send to wa
// document.addEventListener("DOMContentLoaded", function () {
//   console.log("DOM READY");

//   const form = document.getElementById("waForm");
//   if (!form) {
//     console.error("Form waForm TIDAK ditemukan");
//     return;
//   }

//   form.addEventListener("submit", function (e) {
//     e.preventDefault();
//     console.log("FORM SUBMIT TERDETEKSI");

//     const waUrl = "https://wa.me/6281234567890?text=Test%20berhasil";
//     window.open(waUrl, "_blank");
//   });
// });
