// ---------------------------------------------
// Vídeo do topo: respeita "reduzir movimento" (WCAG 2.2.2 / 2.3.3)
// ---------------------------------------------
const videoInicio = document.querySelector('.video-inicio video');
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

if (videoInicio && reduzirMovimento.matches) {
  videoInicio.removeAttribute('autoplay');
  videoInicio.pause();
}

// ---------------------------------------------
// Carrossel acessível
// ---------------------------------------------
const track = document.querySelector('.carrossel-track');

if (track) {
  const slides = Array.from(track.children);
  const nextButton = document.querySelector('.carrossel-btn.next');
  const prevButton = document.querySelector('.carrossel-btn.prev');
  const status = document.getElementById('carrossel-status');

  let currentIndex = 0;

  function updateCarrossel(anunciar) {
    const slideWidth = slides[0].getBoundingClientRect().width;
    track.style.transform = 'translateX(-' + (slideWidth * currentIndex) + 'px)';

    // Só o slide visível fica disponível para leitores de tela
    slides.forEach((slide, i) => {
      const ativo = i === currentIndex;
      slide.classList.toggle('current', ativo);
      slide.setAttribute('aria-hidden', ativo ? 'false' : 'true');
    });

    if (anunciar && status) {
      const img = slides[currentIndex].querySelector('img');
      status.textContent = 'Foto ' + (currentIndex + 1) + ' de ' + slides.length +
        (img && img.alt ? ': ' + img.alt : '');
    }
  }

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarrossel(true);
  });

  prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarrossel(true);
  });

  // Setas do teclado quando o foco está em um dos botões
  [nextButton, prevButton].forEach((btn) => {
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); nextButton.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prevButton.click(); }
    });
  });

  window.addEventListener('resize', () => updateCarrossel(false));
  updateCarrossel(false);
}
