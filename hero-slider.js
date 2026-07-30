document.addEventListener('DOMContentLoaded', () => {
  const slideshows = document.querySelectorAll('.hero-slider');
  const imageFiles = [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=1600&q=80'
  ];

  slideshows.forEach((slider) => {
    const slidesMarkup = imageFiles
      .map((src, index) => `<div class="hero-slide${index === 0 ? ' is-active' : ''}" style="background-image: url('${src}');"></div>`)
      .join('');

    slider.innerHTML = `${slidesMarkup}<div class="hero-slider-controls"><button class="hero-slider-btn hero-slider-prev" type="button" aria-label="Previous slide">&#10094;</button><div class="hero-slider-dots" role="tablist" aria-label="Slide navigation"></div><button class="hero-slider-btn hero-slider-next" type="button" aria-label="Next slide">&#10095;</button></div>`;

    const slideElements = Array.from(slider.querySelectorAll('.hero-slide'));
    const dotsContainer = slider.querySelector('.hero-slider-dots');
    const prevButton = slider.querySelector('.hero-slider-prev');
    const nextButton = slider.querySelector('.hero-slider-next');

    slideElements.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `hero-slider-dot${index === 0 ? ' is-active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => {
        showSlide(index);
        resetAutoplay();
      });
      dotsContainer.appendChild(dot);
    });

    let currentIndex = 0;
    let autoplayId;
    const slideDelay = 15000;

    const showSlide = (index) => {
      currentIndex = (index + slideElements.length) % slideElements.length;
      slideElements.forEach((slide, slideIndex) => {
        slide.classList.toggle('is-active', slideIndex === currentIndex);
      });

      const dots = Array.from(dotsContainer.querySelectorAll('.hero-slider-dot'));
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle('is-active', dotIndex === currentIndex);
      });
    };

    const nextSlide = () => showSlide(currentIndex + 1);
    const prevSlide = () => showSlide(currentIndex - 1);

    const resetAutoplay = () => {
      clearInterval(autoplayId);
      autoplayId = setInterval(nextSlide, slideDelay);
    };

    nextButton.addEventListener('click', () => {
      nextSlide();
      resetAutoplay();
    });

    prevButton.addEventListener('click', () => {
      prevSlide();
      resetAutoplay();
    });

    showSlide(0);
    resetAutoplay();
  });
});
