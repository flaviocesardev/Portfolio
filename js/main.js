// ===== NAVBAR: fica mais clara ao rolar / BOTÃO VOLTAR AO TOPO =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
  backToTop.classList.toggle('back-to-top--visible', window.scrollY > window.innerHeight * 0.6);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== MENU MOBILE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const links = document.querySelectorAll('.nav-link');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('navbar__links--open');
    navToggle.classList.toggle('navbar__toggle--active');
    document.body.classList.toggle('no-scroll');
  });
}

links.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('navbar__links--open');
    navToggle.classList.remove('navbar__toggle--active');
    document.body.classList.remove('no-scroll');
  });
});

// ===== SCROLL SPY: destaca o link da seção visível =====
const sections = document.querySelectorAll('main section[id]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));

// ===== ANIMAÇÃO DE ENTRADA AO ROLAR =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ===== ANO DINÂMICO NO RODAPÉ =====
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ===== EFEITO "MÁQUINA DE ESCREVER" NO DESTAQUE DA DESCRIÇÃO =====
const typedHighlight = document.getElementById('typedHighlight');
const highlights = ['Pagamentos', 'NF-e', 'Logística'];

if (typedHighlight && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let wordIndex = 0;
  let charIndex = 0;
  let typing = true;

  const tick = () => {
    const current = highlights[wordIndex];

    if (typing) {
      charIndex++;
      typedHighlight.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        typing = false;
        setTimeout(tick, 1800);
        return;
      }
    } else {
      charIndex--;
      typedHighlight.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        typing = true;
        wordIndex = (wordIndex + 1) % highlights.length;
      }
    }

    setTimeout(tick, typing ? 80 : 40);
  };

  typedHighlight.textContent = '';
  setTimeout(tick, 800);
}

// ===== TILT SUTIL NA FOTO (segue o mouse) =====
const heroPhoto = document.querySelector('#heroPhoto .hero__photo');
const heroPhotoWrapper = document.getElementById('heroPhoto');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroPhoto && heroPhotoWrapper && !prefersReducedMotion) {
  const maxTilt = 8; // graus

  heroPhotoWrapper.addEventListener('mousemove', (e) => {
    const rect = heroPhotoWrapper.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    heroPhoto.style.transform = `rotateY(${x * maxTilt}deg) rotateX(${-y * maxTilt}deg) scale(1.04)`;
  });

  heroPhotoWrapper.addEventListener('mouseleave', () => {
    heroPhoto.style.transform = 'rotateY(0) rotateX(0) scale(1)';
  });
}

// ===== SLIDESHOW NAS IMAGENS DOS PROJETOS (hover com crossfade) =====
document.querySelectorAll('.project-card__image[data-images]').forEach(el => {
  const images = el.dataset.images.split(',');
  if (images.length <= 1) return;

  const card = el.closest('.project-card');

  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity 0.45s ease;pointer-events:none;z-index:0;';
  el.appendChild(overlay);

  let idx = 0;
  let timer = null;

  const crossfade = (nextIdx) => {
    overlay.style.backgroundImage = `url('${images[nextIdx]}')`;
    overlay.style.opacity = '1';
    setTimeout(() => {
      idx = nextIdx;
      el.style.backgroundImage = `url('${images[idx]}')`;
      overlay.style.transition = 'none';
      overlay.style.opacity = '0';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        overlay.style.transition = 'opacity 0.45s ease';
      }));
    }, 450);
  };

  card.addEventListener('mouseenter', () => {
    crossfade((idx + 1) % images.length);
    timer = setInterval(() => crossfade((idx + 1) % images.length), 1300);
  });

  card.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = null;
    if (idx !== 0) crossfade(0);
  });
});


// ==========================================
// ===== REQUISITOS ADICIONADOS PARA A ATIVIDADE =====
// ==========================================

// ===== TOGGLE DE TEMA (CLARO/ESCURO) =====
const themeToggle = document.getElementById('themeToggle');

const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  document.body.classList.toggle('dark-theme', isDark);

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Ativar tema claro' : 'Ativar tema escuro');
    themeToggle.setAttribute('title', isDark ? 'Ativar tema claro' : 'Ativar tema escuro');
  }
};

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
  });
}

// ===== VALIDAÇÃO DO FORMULÁRIO DE CONTATO & CAIXA MODAL (COM WEB3FORMS) =====
const contactForm = document.getElementById('contactForm');
const contactModal = document.getElementById('contactModal');
const closeModal = document.getElementById('closeModal');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede o recarregamento da página
    
    // Captura dos elementos e valores dos inputs
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    
    // Resetar mensagens de erro anteriores
    nameError.textContent = '';
    emailError.textContent = '';
    messageError.textContent = '';
    
    let isValid = true;
    
    // 1. Validação do campo Nome
    if (nameInput.value.trim() === '') {
      nameError.textContent = 'Por favor, preencha o seu nome.';
      isValid = false;
    }
    
    // 2. Validação do campo E-mail (Verificação de preenchimento e Regex de formato válido)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
      emailError.textContent = 'Por favor, preencha o seu e-mail.';
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = 'Insira um e-mail em um formato válido (exemplo: usuario@dominio.com).';
      isValid = false;
    }
    
    // 3. Validação do campo Mensagem
    if (messageInput.value.trim() === '') {
      messageError.textContent = 'Por favor, insira a sua mensagem.';
      isValid = false;
    }
    
    // 4. Se passar por todas as validações, envia os dados via API
    if (isValid) {
      // Feedback visual no botão
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      // Prepara os dados do formulário
      const formData = new FormData(contactForm);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      // Envia para o Web3Forms
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: json
      })
      .then(async (response) => {
        if (response.status === 200) {
          // Sucesso! Limpa o form e abre o modal
          contactForm.reset();
          if (contactModal) {
            contactModal.classList.add('modal--open');
            contactModal.setAttribute('aria-hidden', 'false');
          }
        } else {
          alert("Ocorreu um erro ao enviar a mensagem. Tente novamente.");
        }
      })
      .catch(error => {
        console.error(error);
        alert("Erro de conexão ao tentar enviar a mensagem.");
      })
      .finally(() => {
        // Restaura o botão ao estado original independente de sucesso ou erro
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      });
    }
  });
}

// Fechamento da Caixa Modal de Feedback Visual
if (closeModal && contactModal) {
  closeModal.addEventListener('click', () => {
    contactModal.classList.remove('modal--open');
    contactModal.setAttribute('aria-hidden', 'true');
  });
  
  // Fecha se o usuário clicar na área cinza escura externa ao modal
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove('modal--open');
      contactModal.setAttribute('aria-hidden', 'true');
    }
  });
}