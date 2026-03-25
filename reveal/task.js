// 1. Создаем наблюдатель
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    // 2. Если блок появился в зоне видимости
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal_active');
      // Если нужно, чтобы анимация сработала только один раз, 
      // прекращаем наблюдение за этим элементом:
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1 // Блок активируется, когда видно 10% его площади
});

// 3. Находим все нужные блоки и запускаем слежку
const blocks = document.querySelectorAll('.reveal');
blocks.forEach(block => observer.observe(block));

