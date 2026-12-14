// Form Progress Bar Elements
const form = document.getElementById("signupForm");
const fields = [
    document.getElementById("fullname"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];
const progressBar = document.getElementById("progressBar");
const readyMsg = document.getElementById("readyMsg");

// Calculate and Update Progress Bar (25% per filled field)
function updateProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    if (percentage === 100) {
        readyMsg.textContent = "Ready to submit!";
    } else {
        readyMsg.textContent = "";
    }
}

// Listen for Input and Change Events on All Required Fields
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle Form Submission
form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club!");
    form.reset();
    updateProgress();
});

// Handle Coach Contact Button Click
document.getElementById("contactBtn").addEventListener("click", function () {
    alert("You can reach Coach Daniel at daniel.kampusfit@umt.edu.my");
});