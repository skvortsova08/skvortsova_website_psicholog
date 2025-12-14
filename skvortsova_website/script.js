// Интерактивность ПК: Всплывающие подсказки (Tooltips)
document.addEventListener('DOMContentLoaded', function() {
    const factItems = document.querySelectorAll('.fact-item');

    factItems.forEach(item => {
        // Создаем всплывающий элемент для каждого факта
        const tooltip = document.createElement('div');
        tooltip.className = 'fact-tooltip';
        
        // Получаем текст подсказки из атрибута data-tooltip 
        const tooltipText = item.getAttribute('data-tooltip');
        if (tooltipText) {
            tooltip.textContent = tooltipText;
            item.appendChild(tooltip);

            // Обработчики событий только для ПК (наведение курсора)
            item.addEventListener('mouseover', () => {
                // Показываем подсказку
                tooltip.style.opacity = '1';
                tooltip.style.visibility = 'visible';
            });

            item.addEventListener('mouseout', () => {
                // Скрываем подсказку
                tooltip.style.opacity = '0';
                tooltip.style.visibility = 'hidden';
            });
        }
    });
});