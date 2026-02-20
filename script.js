document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const revealTop = reveal.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load

    // Initialize Charts
    initCharts();

    // Theme Toggle (Simplified)
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    });
});

function initCharts() {
    // Readiness Score Chart (Gauge-like)
    const readinessCtx = document.getElementById('readinessChart');
    if (readinessCtx) {
        new Chart(readinessCtx, {
            type: 'doughnut',
            data: {
                labels: ['Ready', 'To Improve'],
                datasets: [{
                    data: [85, 15],
                    backgroundColor: ['#8a2be2', 'rgba(255, 255, 255, 0.05)'],
                    borderWidth: 0,
                    circumference: 180,
                    rotation: 270,
                }]
            },
            options: {
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                },
                cutout: '80%',
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Accuracy vs Speed Chart
    const accuracyCtx = document.getElementById('accuracyChart');
    if (accuracyCtx) {
        new Chart(accuracyCtx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Mock Test Performance',
                    data: [
                        { x: 10, y: 80 },
                        { x: 15, y: 75 },
                        { x: 20, y: 60 },
                        { x: 25, y: 90 },
                        { x: 30, y: 85 }
                    ],
                    backgroundColor: '#00d2ff'
                }]
            },
            options: {
                scales: {
                    x: {
                        title: { display: true, text: 'Speed (Questions/Hour)', color: '#64748b' },
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    },
                    y: {
                        title: { display: true, text: 'Accuracy (%)', color: '#64748b' },
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    }
                },
                plugins: {
                    legend: { display: false }
                },
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Progress Over Time Chart
    const progressCtx = document.getElementById('progressChart');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'line',
            data: {
                labels: ['Mock 1', 'Mock 2', 'Mock 3', 'Mock 4', 'Mock 5', 'Mock 6'],
                datasets: [{
                    label: 'Score Improvemet',
                    data: [65, 68, 72, 70, 78, 85],
                    borderColor: '#8a2be2',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(138, 43, 226, 0.1)'
                }]
            },
            options: {
                scales: {
                    y: { beginAtZero: false, grid: { color: 'rgba(255, 255, 255, 0.05)' } },
                    x: { grid: { display: false } }
                },
                plugins: {
                    legend: { display: false }
                },
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}
