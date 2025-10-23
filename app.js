// This event listener ensures the script runs after the entire HTML document is loaded.
document.addEventListener('DOMContentLoaded', () => {

    // --- Smooth Scrolling for Navigation Links ---
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevents the default jump behavior
            
            // Get the ID of the target section (e.g., 'about', 'skills')
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Scroll smoothly to the target section, with an offset for the fixed header
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // Adjust the value (80) if your header is taller
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Dynamic Typing Effect in the Hero Section ---
    const typingText = "A passionate Front-End Developer creating beautiful and responsive web applications.";
    const typingElement = document.querySelector('.hero-content p');
    
    // Clear the placeholder text in HTML
    typingElement.textContent = "";

    let charIndex = 0;
    function typeEffect() {
        if (charIndex < typingText.length) {
            typingElement.textContent += typingText.charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, 50); // Adjust typing speed here (50 milliseconds)
        }
    }

    // Start the typing animation
    typeEffect();
});