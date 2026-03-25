const cases = Array.from(document.querySelectorAll('.rotator__case'));
let currentIndex = cases.findIndex(el => el.classList.contains('rotator__case_active'));

setInterval(() => {
  // Убираем класс у текущего элемента
  cases[currentIndex].classList.remove('rotator__case_active');
  
  // Вычисляем индекс следующего элемента (с переходом в начало)
  currentIndex = (currentIndex + 1) % cases.length;
  
  // Добавляем класс новому элементу
  cases[currentIndex].classList.add('rotator__case_active');
}, 1000);