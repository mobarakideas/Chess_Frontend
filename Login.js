// Show Login Form
function showLoginForm() {
    // Hide current content (buttons, logo, etc.)
    document.querySelector('.logo-content').classList.add('hide');
    
    // After hiding the logo/content, show the login form
    setTimeout(() => {
      document.getElementById('loginForm').style.display = 'block';
    }, 500); // Wait for the hide animation to complete
    
    // Hide Register Form if it's visible
    document.getElementById('registerForm').style.display = 'none';
  }
  
  // Show Register Form
  function showRegisterForm() {
    // Hide current content (buttons, logo, etc.)
    document.querySelector('.logo-content').classList.add('hide');
    
    // After hiding the logo/content, show the register form
    setTimeout(() => {
      document.getElementById('registerForm').style.display = 'block';
    }, 500); // Wait for the hide animation to complete
    
    // Hide Login Form if it's visible
    document.getElementById('loginForm').style.display = 'none';
  }
  
  // Reset everything to initial state (optional)
  function resetPage() {
    document.querySelector('.logo-content').classList.remove('hide');
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
  }
  