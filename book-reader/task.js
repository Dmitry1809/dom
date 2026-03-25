const fontSizeControls = document.querySelectorAll('.font-size');
const book = document.getElementById('book'); // Убедитесь, что у контента книги есть id="book"

fontSizeControls.forEach(control => {
    control.addEventListener('click', (event) => {
        event.preventDefault();

        // 1. Меняем активное состояние кнопок
        fontSizeControls.forEach(item => item.classList.remove('font-size_active'));
        control.classList.add('font-size_active');

        // 2. Управляем размером текста в книге
        const size = control.dataset.size;
        
        // Удаляем все возможные классы размеров
        book.classList.remove('book_fs-small', 'book_fs-big');

        // Добавляем нужный, если он есть (для среднего размера ничего не добавляем)
        if (size) {
            book.classList.add(`book_fs-${size}`);
        }
    });
});