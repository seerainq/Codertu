
// Находим поле поиска
const searchInput = document.getElementById("courseSearch");

// Находим все карточки курсов
const courseCards = document.querySelectorAll(".course-card");

// Находим разделы языков
const courseSections = document.querySelectorAll(".course-section");

// Проверяем, что поле поиска существует
if (searchInput) {

    searchInput.addEventListener("input", function () {

        // Получаем текст из поиска
        const searchText = searchInput.value.toLowerCase().trim();

        // Перебираем все карточки
        courseCards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();

            // Проверяем, есть ли совпадение
            if (cardText.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

        // Скрываем раздел языка, если в нём нет подходящих карточек
        courseSections.forEach(function (section) {

            const visibleCards = section.querySelectorAll(
                '.course-card:not([style*="display: none"])'
            );

            section.style.display =
                visibleCards.length > 0 ? "block" : "none";

        });

    });

}
