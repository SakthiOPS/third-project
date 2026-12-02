document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let username = document.getElementById("username");
    let password = document.getElementById("password");

    let userError = document.getElementById("userError");
    let passError = document.getElementById("passError");

    userError.textContent = "";
    passError.textContent = "";
    username.classList.remove("error", "success");
    password.classList.remove("error", "success");

    let valid = true;

    let userRegex = /^[A-Za-z0-9]{5,15}$/;

    if (!userRegex.test(username.value)) {
        userError.textContent = "Username must be 5-15 characters (letters & numbers only).";
        username.classList.add("error");
        valid = false;
    } else {
        username.classList.add("success");
    }

    if (password.value.length < 5) {
        passError.textContent = "Password must be at least 5 characters long.";
        password.classList.add("error");
        valid = false;
    } else {
        password.classList.add("success");
    }

    if (valid) {
        alert("Login Successful ✅ Welcome to Army School Portal!");

        document.getElementById("loginContainer").classList.add("id-hidden");
        document.getElementById("dashboardSection").classList.remove("id-hidden");
    }
});

function showTab(tabId) {
    let contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active-tab");
    }

    document.getElementById(tabId).classList.add("active-tab");
}

document.querySelector('.admission-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    alert("✅Application submitted successfully! Our team will contact you soon.");
    this.reset();
});
