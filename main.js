 // Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add active class to navigation links on scroll
window.addEventListener('scroll', () => {
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('nav ul li a');

    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('nav ul li a[href*=' + id + ']').classList.add('active');
            });
        }
    });
});

// Mobile menu toggle
const mobileMenu = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

// Initialize mobile menu if burger menu exists
if (document.querySelector('.burger')) {
    mobileMenu();
}

// Add animation to player cards on scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.player-card').forEach(card => {
    observer.observe(card);
});

// Update match information
function updateMatchInfo() {
    const matchDate = document.querySelector('.match-date');
    const matchTeams = document.querySelector('.match-teams');
    const matchTime = document.querySelector('.match-time');

    // Example match data - in a real application, this would come from an API
    const nextMatch = {
        date: "Saturday, March 16, 2024",
        homeTeam: "PSG",
        awayTeam: "ROMA",
        time: "21:00 CET"
    };

    matchDate.textContent = nextMatch.date;
    matchTeams.innerHTML =
     `<img class="psgfoto" src="image/psg-Photoroom.png">
        <span>${nextMatch.homeTeam}</span>
        <span>vs</span>
        <span>${nextMatch.awayTeam}</span>
        <img class="romafoto" src="image/roma.png">
    `;
    matchTime.textContent = nextMatch.time;
}

// Call the function to update match information
updateMatchInfo(); 