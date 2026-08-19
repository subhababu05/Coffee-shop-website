// View Menu Button

document.getElementById("viewMenuBtn").addEventListener("click", function () {
    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
});

// Visit Us Button

document.getElementById("visitUsBtn").addEventListener("click", function () {
    document.querySelector(".contacts").scrollIntoView({
        behavior: "smooth"
    });
});

// Contact Form Validation

document.getElementById("contactForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let message = document.getElementById("message").value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobilePattern = /^[0-9]{10}$/;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address");
        return;
    }

    if (!mobilePattern.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number");
        return;
    }

    if (message === "") {
        alert("Please enter your message");
        return;
    }

    alert("Message Sent Successfully!");

    document.getElementById("contactForm").reset();
});