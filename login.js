// Login System JavaScript
let isPasswordVisible = false;

// User credentials database
const users = {
    'admin': {
        password: 'admin123',
        role: 'admin',
        name: 'System Administrator',
        permissions: ['dashboard', 'users', 'pages', 'analytics', 'calendar', 'payments', 'settings']
    },
    'user': {
        password: 'user123',
        role: 'user',
        name: 'Regular User',
        permissions: ['dashboard', 'pages', 'calendar']
    }
};

// Initialize login page
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginPage();
    checkExistingSession();
    loadRememberMeState();
});

// Initialize login page functionality
function initializeLoginPage() {
    const loginForm = document.querySelector('.loginbox');
    const usernameInput = loginForm.querySelector('input[type="text"]');
    const passwordInput = loginForm.querySelector('input[type="password"]');
    const submitButton = loginForm.querySelector('input[type="submit"]');
    
    // Add form submit event listener
    submitButton.addEventListener('click', handleLogin);
    
    // Add input event listeners for real-time validation
    usernameInput.addEventListener('input', clearError);
    passwordInput.addEventListener('input', clearError);
    
    // Add enter key support
    usernameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            passwordInput.focus();
        }
    });
    
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleLogin(e);
        }
    });
    
    // Add focus effects
    usernameInput.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    usernameInput.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
    
    passwordInput.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    passwordInput.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
}

// Handle login form submission
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.querySelector('input[type="text"]').value.trim();
    const password = document.querySelector('input[type="password"]').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate inputs
    if (!username || !password) {
        showError('Please fill in all fields');
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    
    // Simulate API call delay
    setTimeout(() => {
        authenticateUser(username, password, rememberMe);
    }, 1000);
}

// Authenticate user
function authenticateUser(username, password, rememberMe) {
    const user = users[username];
    
    if (user && user.password === password) {
        // Login successful
        const sessionData = {
            username: username,
            role: user.role,
            name: user.name,
            permissions: user.permissions,
            loginTime: new Date().toISOString(),
            rememberMe: rememberMe
        };
        
        // Save session
        saveSession(sessionData);
        
        // Save remember me state
        if (rememberMe) {
            localStorage.setItem('rememberMe', 'true');
            localStorage.setItem('savedUsername', username);
        } else {
            localStorage.removeItem('rememberMe');
            localStorage.removeItem('savedUsername');
        }
        
        // Show success message
        showSuccessMessage();
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
        
    } else {
        // Login failed
        setLoadingState(false);
        showError('Invalid username or password');
        
        // Clear password field
        document.querySelector('input[type="password"]').value = '';
        document.querySelector('input[type="password"]').focus();
    }
}

// Save user session
function saveSession(sessionData) {
    if (sessionData.rememberMe) {
        // Save to localStorage for persistent session
        localStorage.setItem('skylineSession', JSON.stringify(sessionData));
    } else {
        // Save to sessionStorage for temporary session
        sessionStorage.setItem('skylineSession', JSON.stringify(sessionData));
    }
}

// Check for existing session
function checkExistingSession() {
    const session = getSession();
    
    if (session) {
        // User is already logged in, redirect to dashboard
        window.location.href = 'dashboard.html';
    }
}

// Get current session
function getSession() {
    const localSession = localStorage.getItem('skylineSession');
    const sessionSession = sessionStorage.getItem('skylineSession');
    
    if (localSession) {
        return JSON.parse(localSession);
    } else if (sessionSession) {
        return JSON.parse(sessionSession);
    }
    
    return null;
}

// Clear session
function clearSession() {
    localStorage.removeItem('skylineSession');
    sessionStorage.removeItem('skylineSession');
    localStorage.removeItem('rememberMe');
    localStorage.removeItem('savedUsername');
}

// Show error message
function showError(message) {
    // Create error element if it doesn't exist
    let errorElement = document.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(14, 165, 233, 0.9);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 10px 30px rgba(14, 165, 233, 0.3);
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
            font-family: 'Cairo', sans-serif;
            font-weight: 500;
        `;
        document.body.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 5000);
}

// Clear error message
function clearError() {
    const errorElement = document.querySelector('.error-message');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Show success message
function showSuccessMessage() {
    const submitButton = document.querySelector('input[type="submit"]');
    const originalValue = submitButton.value;
    
    submitButton.value = 'Success!';
    submitButton.style.background = 'linear-gradient(135deg, #0ea5e9, #0284c7)';
    submitButton.style.transform = 'scale(1.05)';
}

// Set loading state
function setLoadingState(loading) {
    const submitButton = document.querySelector('input[type="submit"]');
    const loginbox = document.querySelector('.loginbox');
    
    if (loading) {
        loginbox.classList.add('loading');
        submitButton.value = 'Signing in...';
        submitButton.disabled = true;
    } else {
        loginbox.classList.remove('loading');
        submitButton.value = 'Sign in';
        submitButton.disabled = false;
    }
}

// Utility function to check if user has permission
function hasPermission(permission) {
    const session = getSession();
    return session && session.permissions.includes(permission);
}

// Utility function to get current user role
function getCurrentUserRole() {
    const session = getSession();
    return session ? session.role : null;
}

// Utility function to get current user name
function getCurrentUserName() {
    const session = getSession();
    return session ? session.name : null;
}

// Logout function
function logout() {
    clearSession();
    window.location.href = 'login.html';
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .loginbox.focused input {
        transform: translateY(-2px);
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
    }
`;
document.head.appendChild(style);

// Load Remember Me State
function loadRememberMeState() {
    const rememberMe = localStorage.getItem('rememberMe');
    const savedUsername = localStorage.getItem('savedUsername');
    
    if (rememberMe === 'true' && savedUsername) {
        // Check if remember me is enabled
        document.getElementById('rememberMe').checked = true;
        document.getElementById('username').value = savedUsername;
        
        // Focus on password field
        document.getElementById('password').focus();
    }
}

// Export functions for use in dashboard
window.authUtils = {
    getSession,
    clearSession,
    hasPermission,
    getCurrentUserRole,
    getCurrentUserName,
    logout
};
