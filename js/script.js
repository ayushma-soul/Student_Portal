// Register
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    let user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");
    window.location.href = "login.html";
  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      alert("Login Successfully");
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid Credentials");
    }
  });
}

// Logout
function logout() {
  window.location.href = "index.html";
}

// Course Card
let courses = JSON.parse(localStorage.getItem("courses")) || [];

function addCourse() {
  let name = document.getElementById("courseName").value;
  let credit = document.getElementById("courseCredit").value;

  if (name === "" || credit === "") {
    alert("All fields required");
    return;
  }

  courses.push({ name, credit });
  localStorage.setItem("courses", JSON.stringify(courses));
  location.reload();
}

function displayCourses() {
  let list = document.getElementById("courseList");
  if (!list) return;

  list.innerHTML = "";
  courses.forEach((c, index) => {
    list.innerHTML += `
<div class="col-md-4">
<div class="card p-3 mb-3">
<h5>${c.name}</h5>
<p>Credit: ${c.credit}</p>
<button onclick="deleteCourse(${index})" class="btn btn-danger btn-sm">Delete</button>
</div>
</div>
`;
  });

  document.getElementById("courseCount").innerText = courses.length;
}

function deleteCourse(index) {
  courses.splice(index, 1);
  localStorage.setItem("courses", JSON.stringify(courses));
  location.reload();
}

displayCourses();

//Search
let search = document.getElementById("search");
if (search) {
  search.addEventListener("keyup", function () {
    let filter = search.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
      let text = card.innerText.toLowerCase();
      card.style.display = text.includes(filter) ? "" : "none";
    });
  });
}

//Contact
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message Sent Successfully!");
    contactForm.reset();
  });
}

// Default Demo User
if (!localStorage.getItem("user")) {
  localStorage.setItem(
    "user",
    JSON.stringify({
      name: "Demo Student",
      email: "demo@gmail.com",
      password: "098765",
    }),
  );
}
// Search Bar
search.addEventListener("keyup", function () {
  let filter = search.value.toLowerCase();
  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(filter) ? "" : "none";
  });
});
