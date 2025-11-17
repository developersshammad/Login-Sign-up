const loginToggle = document.getElementById('login-toggle');
const signupToggle = document.getElementById('signup-toggle');
const container = document.querySelector('.container');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

loginToggle.addEventListener('click', () => {
    container.classList.remove('signup-active');
    loginToggle.classList.add('active');
    signupToggle.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
});

signupToggle.addEventListener('click', () => {
    container.classList.add('signup-active');
    signupToggle.classList.add('active');
    loginToggle.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Form validation
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            input.style.borderColor = '#28a745';
        }
    });

    // Email validation
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput && emailInput.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value)) {
            emailInput.style.borderColor = '#dc3545';
            isValid = false;
        }
    }

    // Password confirmation validation for signup
    if (form.id === 'signup-form') {
        const password = form.querySelector('input[type="password"]:nth-of-type(1)');
        const confirmPassword = form.querySelector('input[type="password"]:nth-of-type(2)');
        if (password && confirmPassword && password.value !== confirmPassword.value) {
            confirmPassword.style.borderColor = '#dc3545';
            isValid = false;
        }
    }

    return isValid;
}

// Add form submission handlers
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(loginForm)) {
        alert('Login successful!');
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateForm(signupForm)) {
        alert('Account created successfully!');
    }
});

// Reset input styles on focus
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', () => {
        input.style.borderColor = '#667eea';
    });
});
