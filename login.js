document.addEventListener("DOMContentLoaded", () => { 
  const form = document.getElementById("loginForm"); 
  const errorMsg = document.getElementById("errorMsg"); 
  const spinner = document.getElementById("loadingSpinner");   
  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");

  togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password"; 
    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "Hide" : "Show";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = passwordInput.value.trim();

    errorMsg.style.display = "none"; 
    spinner.classList.remove("d-none");  

    if (!username || !password) {
      errorMsg.textContent = "Please enter both username and password.";
      errorMsg.style.display = "block";
      spinner.classList.add("d-none");
      return;
    }

    const mockUsers = [ // Mock user data
      { username: "demo", password: "demo123" },
      { username: "test", password: "test123" }
    ];

    const mockUser = mockUsers.find(  
      user => user.username === username && user.password === password
    );

    if (mockUser) {
      localStorage.setItem("token", "mock-token");
      spinner.classList.add("d-none");
      window.location.href = "/Components/Product/products.html";
      return;
    }

    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      spinner.classList.add("d-none");

      if (!response.ok) {
        throw new Error("Invalid credentials. Please try again.");
      }

      const data = await response.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/Components/Product/products.html";
      } else {
        throw new Error("Login failed. No token received.");
      }
    } catch (error) {
      console.error("Login error:", error);
      errorMsg.textContent = error.message;
      errorMsg.style.display = "block";
    }
  });
});
