
// PAGEVAULT AUTHENTICATION

const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authDescription = document.getElementById("authDescription");

function switchTab(mode) {

    const isLogin = mode === "login";

    loginForm.hidden = !isLogin;
    registerForm.hidden = isLogin;

    loginTab.classList.toggle("active", isLogin);
    registerTab.classList.toggle("active", !isLogin);

    authTitle.textContent = isLogin
        ? "Sign in to PageVault"
        : "Create your account";

    authSubtitle.textContent = isLogin
        ? "WELCOME BACK"
        : "JOIN PAGEVAULT";

    authDescription.textContent = isLogin
        ? "Enter your details to access your library."
        : "Register today and start exploring books.";

    document.getElementById("loginError").textContent = "";
    document.getElementById("registerError").textContent = "";
}

loginTab.addEventListener("click", () => switchTab("login"));

registerTab.addEventListener("click", () => switchTab("register"));

// SHOW / HIDE PASSWORD

document.querySelectorAll(".show-password").forEach(button => {

    button.addEventListener("click", () => {

        const input = document.getElementById(button.dataset.target);

        const visible = input.type === "password";

        input.type = visible ? "text" : "password";

        button.textContent = visible ? "Hide" : "Show";

    });

});

// GET REGISTERED USERS

function getUsers() {

    try {
        const users = JSON.parse(
            localStorage.getItem("pagevaultUsers") || "[]"
        );

        return Array.isArray(users) ? users : [];

    } catch {
        return [];
    }
}

// REGISTER ACCOUNT

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const department = document.getElementById("registerDepartment").value;

    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const error = document.getElementById("registerError");

    error.textContent = "";

    if (name.length < 2) {
        error.textContent = "Please enter your full name.";
        return;
    }

    if (!department) {
        error.textContent = "Please select your department.";
        return;
    }

    if (password.length < 8) {
        error.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        error.textContent = "Passwords do not match.";
        return;
    }

    const users = getUsers();

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        error.textContent = "This email is already registered.";
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        department,
        password
    };

    users.push(newUser);

    localStorage.setItem("pagevaultUsers", JSON.stringify(users));

    alert("Account created successfully! Please sign in.");

    registerForm.reset();

    document.getElementById("loginEmail").value = email;

    switchTab("login");

});

// LOGIN ACCOUNT

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    const password = document.getElementById("loginPassword").value;

    const error = document.getElementById("loginError");

    error.textContent = "";

    const users = getUsers();

    const user = users.find(item =>
        item.email === email &&
        item.password === password
    );

    if (!user) {
        error.textContent = "Invalid email or password.";
        return;
    }

    const session = {
        id: user.id,
        name: user.name,
        email: user.email,
        department: user.department
    };

    const remember = document.getElementById("rememberMe").checked;

    if (remember) {
        localStorage.setItem("pagevaultSession", JSON.stringify(session));
        sessionStorage.removeItem("pagevaultSession");
    } else {
        sessionStorage.setItem("pagevaultSession", JSON.stringify(session));
        localStorage.removeItem("pagevaultSession");
    }

    window.location.href = "index.html";

});