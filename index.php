
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>♟️ChessPlaza♟️</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Kanit:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body class="light-mode">
  <div class="container d-flex justify-content-center align-items-center min-vh-100">
    <div id="homeCard" class="glass-card text-center">
      <h1 class="mb-3">♟️ <span class="brand">Chess Plaza</span></h1>
      <p class="lead mb-4">Play chess Rank up and become a <strong>Legend</strong>!</p>
      <div class="mb-4 d-flex justify-content-center flex-wrap gap-3">
        <button class="btn btn-outline-dark btn-animate" onclick="showForm('login')">🔓 Login</button>
        <button class="btn btn-outline-dark btn-animate" onclick="showForm('register')">📝 Register</button>
        <a href="assets/index.html" class="btn btn-warning btn-animate text-dark">🎮 Play Offline</a>
      </div>
      <div class="theme-toggle mt-3">
        <label class="form-switch">
          <input type="checkbox" id="themeToggle">
          <i></i>
        </label>
        <span class="theme-label">Toggle Theme</span>
      </div>
    </div>

    <div id="formCard" class="glass-card d-none">
      <button class="btn-close float-end" onclick="goBack()"></button>
      <h2 id="formTitle" class="mb-4"></h2>
      <form id="authForm">
        <div class="mb-3">
          <input type="text" class="form-control" id="username" placeholder="Username" required>
        </div>
        <div class="mb-3">
          <input type="password" class="form-control" id="password" placeholder="Password" required>
        </div>
        <div class="mb-3 d-none" id="emailGroup">
          <input type="email" class="form-control" id="email" placeholder="Email">
        </div>
        <button type="submit" class="btn btn-warning w-100" id="formBtn">Submit</button>
      </form>
    </div>
  </div>
  <script src="Theme.js"></script>
  <script src="script.js"></script>
</body>
</html>
