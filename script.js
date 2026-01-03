// Typing effect
const typedText = document.querySelector(".typing");
const words = ["Web Designer", "Frontend Developer", "UI/UX Designer"];
let wordIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < words[wordIndex].length) {
        typedText.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 150);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        typedText.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 100);
    } else {
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if(words.length) setTimeout(type, 1000);

    // Add floating shapes dynamically
    const home = document.querySelector('.home');
    for(let i=0;i<3;i++){
        const shape = document.createElement('div');
        shape.classList.add('shape', 'shape'+(i+1));
        home.appendChild(shape);
    }
});
// ===== Technical Skill Bars Animation =====
document.querySelectorAll('.skill-bar').forEach(bar => {
    const progress = bar.querySelector('.progress');
    const percent = progress.getAttribute('data-percent');

    const percentText = document.createElement('span');
    percentText.classList.add('percent-text');
    percentText.textContent = '0%';
    progress.appendChild(percentText);

    let width = 0;
    const interval = setInterval(() => {
        if (width >= parseInt(percent)) {
            clearInterval(interval);
        } else {
            width++;
            progress.style.width = width + '%';
            percentText.textContent = width + '%';
        }
    }, 15);
});

// ===== Professional Circular Skills Animation =====
document.querySelectorAll('.circle').forEach(circle => {
    const number = circle.querySelector('.number');
    const progressCircle = circle.querySelector('.progress-circle');
    const percent = circle.getAttribute('data-percent');
    let current = 0;

    const radius = progressCircle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = circumference;

    const interval = setInterval(() => {
        if (current >= percent) {
            clearInterval(interval);
        } else {
            current++;
            number.textContent = current + '%';
            const offset = circumference - (current / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
        }
    }, 15);
});
document.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Message Sent Successfully!");
});

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
    this.reset();
});

function downloadCV() {
    const link = document.createElement("a");
    link.href = "AKESHA DULMINI BANDARA (2).pdf";
    link.download = "AKESHA_DULMINI_BANDARA_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
// NAVBAR SCROLL FIX
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (!targetSection) return;

        const headerOffset = document.querySelector('.header').offsetHeight;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });

        // Active class
        document.querySelectorAll('.navbar a').forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
    });
});


document.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    alert("Message Sent Successfully!");
});