/**
 * ACCEPT IT - Main Application Script
 * Features: i18n Translation Matrix, Theme Switcher, Scroll Animations, Form Handler
 */

// ================= I18N DICTIONARY =================
const translations = {
  fr: {
    nav: { home: "Accueil", about: "À propos", services: "Services", portfolio: "Réalisations", contact: "Contact" },
    hero: {
      badge: "🇨🇲 Agence digital leader au Cameroun",
      title: "Nous façonnons l'avenir digital de votre entreprise",
      subtitle: "Accept IT conçoit des plateformes web sur-mesure, des applications mobiles performantes et des stratégies digitales à fort impact.",
      btnContact: "Démarrer un projet",
      btnWork: "Nos réalisations"
    },
    about: {
      title: "Qui sommes-nous ?",
      subtitle: "Votre partenaire technologique d'excellence en Afrique centrale",
      heading: "Allier innovation technique et vision stratégique",
      p1: "Basée au Cameroun, Accept IT est une agence informatique spécialisée dans le développement de solutions web et mobiles modernes. Nous accompagnons startups, PME et grandes institutions dans leur transformation numérique.",
      p2: "Notre équipe d'ingénieurs et designers passionnés s'engage à livrer des produits robustes, sécurisés et évolutifs qui respectent les normes internationales du secteur."
    },
    stats: { projects: "Projets livrés", satisfaction: "Satisfaction clients", support: "Support technique", experience: "Ans d'expérience" },
    services: {
      title: "Nos expertise & services",
      subtitle: "Des solutions digitales complètes adaptées à vos objectifs",
      s1Title: "Développement web", s1Desc: "Sites vitrines, plateformes e-commerce et applications web sur-mesure rapides et référencées.",
      s2Title: "Applications mobiles", s2Desc: "Conception d'applications iOS et Android fluides et intuitives (React Native, Flutter).",
      s3Title: "Design UI/UX", s3Desc: "Interfaces modernes, ergonomiques et centrées sur l'expérience utilisateur.",
      s4Title: "Cloud & DevOps", s4Desc: "Hébergement haute disponibilité, sécurisation des données et infrastructure cloud."
    },
    portfolio: {
      title: "Nos réalisations",
      subtitle: "Découvrez quelques-uns de nos projets récents",
      p1Title: "Plateforme e-commerce africaine", p1Desc: "Intégration de paiement Mobile Money (Orange/MTN) et cartes bancaires.",
      p2Title: "Logiciel de gestion hospitalière", p2Desc: "Gestion des dossiers patients, rendez-vous et facturation en temps réel.",
      p3Title: "Portail d'entreprise institutionnel", p3Desc: "Site web haute performance pour un groupe financier basé à Douala."
    },
    contact: {
      title: "Contactez-nous",
      subtitle: "Discutons de votre prochain projet numérique",
      infoTitle: "Parlons de votre projet",
      infoDesc: "Vous avez un projet en tête ou souhaitez moderniser votre système actuel ? Notre équipe est là pour vous aider.",
      name: "Nom complet",
      email: "Adresse email",
      service: "Service requis",
      sWeb: "Développement web", sMobile: "Application mobile", sDesign: "Design UI/UX", sCloud: "Conseil & cloud",
      message: "Votre message",
      sendBtn: "Envoyer le message",
      successMsg: "Merci ! Votre message a été envoyé avec succès. Notre équipe vous recontactera sous 24h."
    },
    footer: { tagline: "Votre partenaire digital de confiance au Cameroun.", rights: "Tous droits réservés." }
  },
  en: {
    nav: { home: "Home", about: "About us", services: "Services", portfolio: "Portfolio", contact: "Contact" },
    hero: {
      badge: "🇨🇲 Leading digital agency in Cameroon",
      title: "We shape the digital future of your business",
      subtitle: "Accept IT builds custom web platforms, high-performance mobile apps, and high-impact digital strategies.",
      btnContact: "Start a project",
      btnWork: "Our work"
    },
    about: {
      title: "About Accept IT",
      subtitle: "Your premier technology partner in Central Africa",
      heading: "Combining technical innovation with strategic vision",
      p1: "Based in Cameroon, Accept IT is an IT agency specializing in modern web and mobile solution development. We help startups, SMEs, and corporate clients undergo digital transformation.",
      p2: "Our team of passionate engineers and designers is committed to delivering robust, secure, and scalable digital products aligned with global industry standards."
    },
    stats: { projects: "Projects delivered", satisfaction: "Client satisfaction", support: "Technical support", experience: "Years experience" },
    services: {
      title: "Our expertise & services",
      subtitle: "End-to-end digital solutions tailored to your business goals",
      s1Title: "Web development", s1Desc: "Custom web applications, corporate websites, and SEO-optimized e-commerce platforms.",
      s2Title: "Mobile apps", s2Desc: "Intuitive cross-platform iOS and Android mobile apps (React Native, Flutter).",
      s3Title: "UI/UX design", s3Desc: "Modern, scalable user interfaces designed for conversion and seamless user experience.",
      s4Title: "Cloud & DevOps", s4Desc: "High-availability hosting, data security management, and cloud infrastructure setup."
    },
    portfolio: {
      title: "Our portfolio",
      subtitle: "Explore some of our recent client success stories",
      p1Title: "African e-commerce platform", p1Desc: "Seamless Mobile Money (Orange/MTN) and credit card payment integration.",
      p2Title: "Hospital management software", p2Desc: "Real-time electronic health records, scheduling, and billing solution.",
      p3Title: "Corporate enterprise portal", p3Desc: "High-performance institutional site for a financial firm in Douala."
    },
    contact: {
      title: "Contact us",
      subtitle: "Let's discuss your next digital product",
      infoTitle: "Let's talk about your project",
      infoDesc: "Have an ambitious project in mind or looking to upgrade your tech stack? Our experts are ready.",
      name: "Full name",
      email: "Email address",
      service: "Required service",
      sWeb: "Web development", sMobile: "Mobile app", sDesign: "UI/UX design", sCloud: "Consulting & cloud",
      message: "Your message",
      sendBtn: "Send message",
      successMsg: "Thank you! Your message has been sent successfully. We will reach out within 24 hours."
    },
    footer: { tagline: "Your trusted digital technology partner in Cameroon.", rights: "All rights reserved." }
  }
};

// ================= STATE MANAGEMENT =================
let currentLang = localStorage.getItem('acceptit_lang') || 'fr';
let currentTheme = localStorage.getItem('acceptit_theme') || 'dark';

// DOM Elements
const langToggleBtn = document.getElementById('lang-toggle');
const langLabel = document.getElementById('lang-label');
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const mobileToggleBtn = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  // Set initial year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Apply saved/default preferences
  applyTheme(currentTheme);
  applyLanguage(currentLang);

  // Initialize Scroll Animations
  initScrollAnimations();
});

// ================= LANGUAGE ENGINE =================
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('acceptit_lang', lang);
  document.documentElement.lang = lang;
  langLabel.textContent = lang === 'fr' ? 'EN' : 'FR';

  // Translate all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const keys = el.getAttribute('data-i18n').split('.');
    let value = translations[lang];
    
    keys.forEach(k => {
      if (value) value = value[k];
    });

    if (value) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = value;
      } else {
        el.textContent = value;
      }
    }
  });
}

langToggleBtn.addEventListener('click', () => {
  const nextLang = currentLang === 'fr' ? 'en' : 'fr';
  applyLanguage(nextLang);
});

// ================= THEME ENGINE =================
function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('acceptit_theme', theme);
  document.documentElement.setAttribute('data-theme', theme);

  if (theme === 'dark') {
    themeIcon.className = 'fa-solid fa-sun';
  } else {
    themeIcon.className = 'fa-solid fa-moon';
  }
}

themeToggleBtn.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

// ================= MOBILE NAVIGATION =================
mobileToggleBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close mobile menu on clicking a nav link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// Close mobile menu on clicking outside of it
document.addEventListener('click', (event) => {
  const isClickInsideMenu = navMenu.contains(event.target);
  const isClickOnToggle = mobileToggleBtn.contains(event.target);

  if (navMenu.classList.contains('active') && !isClickInsideMenu && !isClickOnToggle) {
    navMenu.classList.remove('active');
  }
});

// ================= SCROLL ANIMATIONS =================
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// Active Nav Link highlight on Scroll
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

// ================= CONTACT FORM HANDLER =================
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = '...';

  // EmailJS Service ID, Template ID
  emailjs.send('service_wc6qqti', 'template_qr05obr', {
    time: (new Date()).toString(),
    from_name: document.getElementById('name').value,
    from_email: document.getElementById('email').value,
    service_requested: document.getElementById('service').value,
    message: document.getElementById('message').value,
    to_email: 'contact@acceptit.cm'
  })
  .then(() => {
    formFeedback.textContent = translations[currentLang].contact.successMsg;
    formFeedback.className = 'form-feedback success';
    contactForm.reset();
  })
  .catch((error) => {
    formFeedback.textContent = "An error occurred. Please send an email directly to contact@acceptit.cm";
    formFeedback.className = 'form-feedback error';
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = translations[currentLang].contact.sendBtn;
  });
});