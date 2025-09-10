/**
 * Mobile Email Helper
 * This script helps ensure email links work better on mobile devices.
 */

// Function to detect Android devices
function isAndroid() {
    return /Android/i.test(navigator.userAgent);
}

// Function to detect iOS devices
function isIOS() {
    return /iPhone|iPad|iPod/i.test(navigator.userAgent);
}

// Function to try opening Gmail app on mobile
function tryOpenGmail(email, subject, body) {
    // Encode parameters
    const params = {
        subject: subject || "",
        body: body || ""
    };
    
    const encodedSubject = encodeURIComponent(params.subject);
    const encodedBody = encodeURIComponent(params.body);
    
    if (isAndroid()) {
        // Try the Gmail intent on Android
        window.location.href = `intent://compose?to=${email}&subject=${encodedSubject}&body=${encodedBody}#Intent;scheme=gmail;package=com.google.android.gm;end`;
        return true;
    }
    
    return false;
}

// Export functions if module system is available
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isAndroid,
        isIOS,
        tryOpenGmail
    };
}
