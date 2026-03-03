// Toggle Mobile Menu
const menu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

menu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const feedback = document.getElementById('formFeedback');
    
    // Simple validation for all fields
    const inputs = this.querySelectorAll('input');
    let isValid = true;

    inputs.forEach(input => {
        if (input.value.trim() === "") isValid = false;
    });

    if (!isValid) {
        feedback.innerText = "Please fill in all fields.";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "Message sent successfully!";
        feedback.style.color = "green";
        this.reset();
        navLinks.classList.remove('active'); // Close menu on submit
    }
});