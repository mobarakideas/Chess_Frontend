
function showForm(type) {
  document.getElementById('homeCard').classList.add('d-none');
  document.getElementById('formCard').classList.remove('d-none');
  document.getElementById('formTitle').textContent = type === 'login' ? 'Login' : 'Register';
  document.getElementById('formBtn').textContent = type === 'login' ? 'Login' : 'Register';
  document.getElementById('emailGroup').classList.toggle('d-none', type === 'login');
}

function goBack() {
  document.getElementById('formCard').classList.add('d-none');
  document.getElementById('homeCard').classList.remove('d-none');
}
