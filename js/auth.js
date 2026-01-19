// Authentication Module
const Auth = {
    // Render auth page
    render() {
        this.setupForms();
    },

    // Setup login and signup forms
    setupForms() {
        const loginForm = document.getElementById('loginFormElement');
        const signupForm = document.getElementById('signupFormElement');
        const showSignupBtn = document.getElementById('showSignupForm');
        const showLoginBtn = document.getElementById('showLoginForm');

        // Toggle between login and signup
        showSignupBtn.onclick = (e) => {
            e.preventDefault();
            document.getElementById('loginForm').classList.add('d-none');
            document.getElementById('signupForm').classList.remove('d-none');
        };

        showLoginBtn.onclick = (e) => {
            e.preventDefault();
            document.getElementById('signupForm').classList.add('d-none');
            document.getElementById('loginForm').classList.remove('d-none');
        };

        // Login form submit
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            this.handleLogin();
        };

        // Signup form submit
        signupForm.onsubmit = (e) => {
            e.preventDefault();
            this.handleSignup();
        };
    },

    // Handle login
    handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            App.showNotification('Please fill in all fields', 'danger');
            return;
        }

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('shophub_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Login successful
            App.login({
                name: user.name,
                email: user.email
            });

            // Reset form
            document.getElementById('loginFormElement').reset();
        } else {
            App.showNotification('Invalid email or password', 'danger');
        }
    },

    // Handle signup
    handleSignup() {
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('signupConfirmPassword').value;

        // Validate form
        if (!name || !email || !password || !confirmPassword) {
            App.showNotification('Please fill in all fields', 'danger');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            App.showNotification('Please enter a valid email address', 'danger');
            return;
        }

        // Validate password length
        if (password.length < 6) {
            App.showNotification('Password must be at least 6 characters long', 'danger');
            return;
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            App.showNotification('Passwords do not match', 'danger');
            return;
        }

        // Get existing users
        const users = JSON.parse(localStorage.getItem('shophub_users') || '[]');

        // Check if email already exists
        if (users.find(u => u.email === email)) {
            App.showNotification('Email already registered', 'danger');
            return;
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password, // In production, this should be hashed
            createdAt: new Date().toISOString()
        };

        // Save user
        users.push(newUser);
        localStorage.setItem('shophub_users', JSON.stringify(users));

        App.showNotification('Account created successfully! Please login.', 'success');

        // Reset form and show login
        document.getElementById('signupFormElement').reset();
        document.getElementById('signupForm').classList.add('d-none');
        document.getElementById('loginForm').classList.remove('d-none');
    }
};
