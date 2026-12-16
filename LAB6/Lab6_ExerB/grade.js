// Error 1 (grade.html, Line 9): Missing "return" in onsubmit="checkMark()", causing the form to submit and reload the page.
// Error 2 (grade.html, Line 17): Typo in onclick="showtable()" (wrong case); should be showTable().
// Error 3 (grade.html, Line 19): Wrong script filename "grades.js"; should be "grade.js".
// Error 4 (grade.js, Line 5): Assignment operator "=" used in if (name = "") instead of comparison "===".
// Error 5 (grade.js, Line 9): Typo in isNan(mark) (wrong case); should be isNaN(mark).
// Error 6 (grade.js, Line 14): Logical AND "&&" used in (mark < 0 && mark > 100); should be logical OR "||".
// Error 7 (grade.js, Line 28): Typo in getElementByID (wrong case); should be getElementById.
// Error 8 (grade.js, Line 30): Spelling error in style.colour; should be style.color.
// Error 9 (grade.js, Line 31): Returning true allows form submission and clears the result; should return false.
// Error 10 (grade.js, Line 38): Loop starts at i = 1 instead of i = 0, skipping grade "A".
// Error 11 (grade.js, Line 42): Typo in innerHtml (wrong case); should be innerHTML.

function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Validate empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Extension: Validate empty mark
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Validate numeric value
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = parseInt(markInput);

    // Validate mark range (0 to 100)
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and colour
    let grade;
    let color;
    if (mark >= 80) {
        grade = "A";
        color = "green";
    } else if (mark >= 65) {
        grade = "B";
        color = "green";
    } else if (mark >= 50) {
        grade = "C";
        color = "orange";
    } else {
        grade = "F";
        color = "red";
    }

    // Display grade result with dynamic colour
    let resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = color;

    // Extension: Display date and time checked
    let timeEl = document.getElementById("checkedTime");
    timeEl.innerHTML = "Checked on: " + new Date();
    timeEl.style.color = color;

    // Prevent form reload
    return false;
}

// Extension: Generate a random whole number between 0 and 100
function generateRandomMark() {
    let randomMark = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomMark;
}

// Display all four grades in a table
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}