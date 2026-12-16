// Set current year automatically in the footer
document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Handle contact form validation and interactive submission feedback
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const service = document.getElementById("service");
            const message = document.getElementById("message");
            const formAlert = document.getElementById("formAlert");

            let isValid = true;

            // Validate required fields using Bootstrap validation classes
            [name, email, message].forEach(function (field) {
                if (!field.checkValidity() || field.value.trim() === "") {
                    field.classList.add("is-invalid");
                    field.classList.remove("is-valid");
                    isValid = false;
                } else {
                    field.classList.remove("is-invalid");
                    field.classList.add("is-valid");
                }
            });

            if (!isValid) {
                formAlert.className = "alert alert-danger";
                formAlert.textContent = "Please fill in all required fields correctly.";
                return;
            }

            // Show success confirmation message
            formAlert.className = "alert alert-success";
            formAlert.textContent =
                "Thank you, " + name.value.trim() + "! Your inquiry regarding " +
                service.value + " has been received.";

            contactForm.reset();
            [name, email, message].forEach(function (field) {
                field.classList.remove("is-valid", "is-invalid");
            });
        });
    }
});