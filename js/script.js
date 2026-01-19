document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    const daysSpan = document.getElementById('days-count');
    if (daysSpan) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        const xmas = new Date('2025-12-24');
        const todayDate = new Date(todayStr);
        
        const ms = xmas - todayDate;
        const days = Math.ceil(ms / (1000 * 60 * 60 * 24));
        
        daysSpan.textContent = days;
    }
});
