// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if the device is mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // Get the email button
    const emailButton = document.querySelector('.gmail-button');
    
    // For mobile devices, modify the email link to work better with mobile Gmail app
    if (isMobile && emailButton) {
        emailButton.addEventListener('click', function(e) {
            // For Android, try to open Gmail app specifically
            if (typeof isAndroid === 'function' && isAndroid()) {
                e.preventDefault();
                
                // Try to open Gmail app using Android intent
                if (typeof tryOpenGmail === 'function') {
                    if (tryOpenGmail('damore.gifting@gmail.com', 'Contact Request', 'Hello Damore Gifting,')) {
                        return; // Successfully attempted to open Gmail app
                    }
                }
                
                // Fallback to mailto: if intent doesn't work
                window.location.href = "mailto:damore.gifting@gmail.com?subject=Contact%20Request&body=Hello%20Damore%20Gifting,";
                return;
            }
            
            // For iOS and other mobile devices, let the mailto: link handle it
            // The default link should work fine
        });
    }
    
    // Add a click animation to buttons
    const buttons = document.querySelectorAll('.contact-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Don't prevent default behavior - let the links work normally
            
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
