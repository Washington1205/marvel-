document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const loginEmail = document.getElementById("loginEmail").value.trim();
  const loginPassword = document.getElementById("loginPassword").value;

  const storedRaw = localStorage.getItem(loginEmail);
  const storedUser = storedRaw ? JSON.parse(storedRaw) : null;

  if (storedUser && storedUser.password === loginPassword) {
    // set simple session
    localStorage.setItem("currentUser", loginEmail);
    alert("Login berhasil! Selamat datang, " + storedUser.nama + "!");
		window.location.href = "Dashboard.html";
  } else {
    alert("Login gagal. Email atau password salah.");
  }
});