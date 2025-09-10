// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add a click animation to buttons
    const buttons = document.querySelectorAll('.contact-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't interfere with default link behavior
            
            // For email button, ensure the link works
            if (button.classList.contains('email-button')) {
                console.log('Email button clicked, redirecting to Gmail...');
            }
            
            // Create a ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            // Remove the ripple after animation completes
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Optional: Add page load animation
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    
    setTimeout(() => {
        container.style.transition = 'opacity 0.5s ease-in-out';
        container.style.opacity = '1';
    }, 100);
});

// Preload images and resources for optimal performance
window.addEventListener('load', () => {
    // You can add resource hints here if needed
    // For example, prefetch other pages or resources
});

// This script is kept minimal for fast loading
// The focus is on smooth animations and proper link handling
