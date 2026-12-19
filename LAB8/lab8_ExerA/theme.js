document.addEventListener("DOMContentLoaded", () => {
  // 1. Automatically set the current year in the footer
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 2. Close the mobile navbar automatically after tapping a link
  const navCollapse = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".resort-navbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight the active nav link based on the section currently on screen
  const sections = document.querySelectorAll("body[id], section[id]");
  window.addEventListener("scroll", () => {
    let currentId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  });

  // 4. Pre-select the room type when a user clicks "Book" on a room card
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((button) => {
    button.addEventListener("click", () => {
      if (roomSelect) {
        roomSelect.value = button.dataset.room;
      }
    });
  });

  // 5. Bootstrap 5 form validation and success alert
  const bookingForm = document.getElementById("bookingForm");
  const formAlert = document.getElementById("formAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        formAlert.classList.add("d-none");
      } else {
        bookingForm.classList.remove("was-validated");
        bookingForm.reset();
        formAlert.classList.remove("d-none");
      }
    });
  }
});