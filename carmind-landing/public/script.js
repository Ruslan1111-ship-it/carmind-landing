document.addEventListener('DOMContentLoaded', function() {
    const fleetSizeInput = document.getElementById('fleet-size');
    const savingsSpan = document.getElementById('savings');

    function updateSavings() {
        const fleetSize = parseInt(fleetSizeInput.value) || 0;
        const savings = fleetSize * 30000; // 30 000 ₽ с машины в год
        savingsSpan.textContent = `${savings.toLocaleString()} ₽`;
    }

    fleetSizeInput.addEventListener('input', updateSavings);
    updateSavings(); // Вызываем сразу, чтобы показать начальное значение
});