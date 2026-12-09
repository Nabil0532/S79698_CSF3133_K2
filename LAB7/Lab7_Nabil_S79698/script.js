document.addEventListener("DOMContentLoaded", function () {

  // =========================================
  // 4. AUTOMATIC SLIDESHOW
  // =========================================
  let slideIndex = 0;

  function showSlides() {
    const slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }

    // Move to next slide
    slideIndex++;
    if (slideIndex > slides.length) {
      slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
  }

  // Initialize slideshow
  showSlides();


  // =========================================
  // 6. PROGRESS BAR INTERACTIVITY
  // =========================================
  const progressBar = document.getElementById("progress-bar");
  const increaseButton = document.getElementById("increase-progress");
  const resetButton = document.getElementById("reset-progress");
  let progress = 0;

  increaseButton.addEventListener("click", function () {
    if (progress < 100) {
      progress += 10;
      progressBar.style.width = progress + "%";
      progressBar.textContent = progress + "%";
    } else {
      alert("Project progress is 100% complete!");
    }
  });

  resetButton.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressBar.textContent = "0%";
  });


  // =========================================
  // 7. COLLAPSIBLE SECTIONS (INDEPENDENT TOGGLE)
  // =========================================
  const collapsibleButtons = document.querySelectorAll(".collapsible");

  collapsibleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const content = this.nextElementSibling;
      const icon = this.querySelector(".icon");

      if (content.style.display === "block") {
        content.style.display = "none";
        icon.textContent = "+";
      } else {
        content.style.display = "block";
        icon.textContent = "−";
      }
    });
  });


  // =========================================
  // 2. FORM SUBMISSION FEEDBACK
  // =========================================
  const portalForm = document.getElementById("portal-form");
  portalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    alert("Welcome back! Logged in as: " + email);
    portalForm.reset();
  });

});