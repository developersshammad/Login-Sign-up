const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const switchLink = document.getElementById('switch-link');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const formTitle = document.getElementById('form-title');
const formSubtitle = document.getElementById('form-subtitle');
const formFooterText = document.getElementById('form-footer-text');
const toggleButtons = document.querySelector('.toggle-buttons');

function showLoginForm() {
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
    loginBtn.classList.add('active');
    signupBtn.classList.remove('active');
    toggleButtons.classList.remove('signup-active');

    formTitle.textContent = 'Sign In';
    formSubtitle.textContent = 'Welcome back! Please sign in to your account.';
    formFooterText.innerHTML = 'Don\'t have an account? <a href="#" id="switch-link">Sign up here</a>';

    // Re-attach event listener
    document.getElementById('switch-link').addEventListener('click', (e) => {
        e.preventDefault();
        showSignupForm();
    });
}

function showSignupForm() {
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
    signupBtn.classList.add('active');
    loginBtn.classList.remove('active');
    toggleButtons.classList.add('signup-active');

    formTitle.textContent = 'Create Account';
    formSubtitle.textContent = 'Join us today! Create your new account.';
    formFooterText.innerHTML = 'Already have an account? <a href="#" id="switch-link">Sign in here</a>';

    // Re-attach event listener
    document.getElementById('switch-link').addEventListener('click', (e) => {
        e.preventDefault();
        showLoginForm();
    });
}

loginBtn.addEventListener('click', showLoginForm);
signupBtn.addEventListener('click', showSignupForm);

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.border = '1px solid #ff6b6b';
            input.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.2)';
            isValid = false;
        } else {
            input.style.border = '1px solid rgba(255, 255, 255, 0.2)';
            input.style.boxShadow = 'none';
        }
    });

    // Email validation
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput && emailInput.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailInput.style.border = '1px solid #ff6b6b';
            emailInput.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.2)';
            isValid = false;
        }
    }

    // Password confirmation validation for signup
    if (form.id === 'signup-form') {
        const password = document.getElementById('signup-password');
        const confirmPassword = document.getElementById('signup-confirm');
        if (password && confirmPassword && password.value !== confirmPassword.value) {
            confirmPassword.style.border = '1px solid #ff6b6b';
            confirmPassword.style.boxShadow = '0 0 0 3px rgba(255, 107, 107, 0.2)';
            isValid = false;
        }
    }

    return isValid;
}

// Add form submission handlers
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(loginForm)) {
        alert('Login successful! Welcome back!');
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(signupForm)) {
        alert('Account created successfully! Welcome to our platform!');
    }
});

// Reset input styles on focus
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', () => {
        input.style.border = '1px solid rgba(255, 255, 255, 0.3)';
        input.style.boxShadow = '0 0 0 3px rgba(255, 255, 255, 0.1)';
    });

    input.addEventListener('blur', () => {
        if (input.value.trim()) {
            input.style.border = '1px solid rgba(255, 255, 255, 0.2)';
            input.style.boxShadow = 'none';
        }
    });
});

// Initialize
showLoginForm();
