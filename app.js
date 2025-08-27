var users = []

function register() {
  var fullname = document.getElementById("fullname").value;
  var age = document.getElementById("age").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  if (!fullname || !age || !email || !password) {
    alert("Please fill all fields.");
    return;
  }

  var users = JSON.parse(localStorage.getItem("data")) || [];

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      alert("Email already registered. Please login.");
      return;
    }
  }

  users.push({ fullname: fullname, age: Number(age), email: email, password: password });
  localStorage.setItem("data", JSON.stringify(users));

  alert("Registration successful!");
  window.location.href = "login.html";
}

function login() {
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  var users = JSON.parse(localStorage.getItem("data"));

  if (!users || users.length === 0) {
    alert("No users found! Please signup first.");
    return;
  }

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      localStorage.setItem("currentUser", JSON.stringify({ validUser: users[i] }));
      alert("Login successful!");
      window.location.href = "home.html";
      return;
    }
  }

  alert("Invalid email or password!");
}




