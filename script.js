// SIGNUP LOGIC
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.some(u => u.email === email);

    if (userExists) {
      document.getElementById('signupMessage').textContent = '⚠️ Email already exists!';
    } else {
      users.push({ name, email, password });
      localStorage.setItem('users', JSON.stringify(users));
      document.getElementById('signupMessage').textContent = '✅ Account created! You can login now.';
      signupForm.reset();
    }
  });
}

// LOGIN LOGIC
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const validUser = users.find(u => u.email === email && u.password === password);

    if (validUser) {
      localStorage.setItem('loggedInUser', JSON.stringify(validUser));
      window.location.href = 'welcome.html';
    } else {
      document.getElementById('loginMessage').textContent = '❌ Invalid email or password!';
    }
  });
}
