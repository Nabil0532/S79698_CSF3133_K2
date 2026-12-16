/* General page styling */
body {
    font-family: Arial, sans-serif;
    background-color: #f4f6f8;
    margin: 0;
    padding: 0;
    color: #333;
}

/* Header styling */
header {
    background-color: #1b4f72;
    color: white;
    padding: 20px;
}

header h1 {
    margin: 0 0 8px 0;
}

header p {
    margin: 0;
}

/* Section card container */
.card {
    background-color: white;
    margin: 16px auto;
    padding: 20px;
    width: 90%;
    max-width: 900px;
    border-radius: 6px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

/* Input and button styling */
input[type="text"] {
    padding: 8px;
    font-size: 14px;
    margin-right: 8px;
}

button {
    padding: 10px 18px;
    background-color: #2e86c1;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    margin-right: 8px;
}

button:hover {
    background-color: #1b4f72;
}

/* Game arena and fixed-size images */
.arena {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 40px;
    margin-top: 20px;
    text-align: center;
}

.arena img {
    width: 120px;
    height: 120px;
    object-fit: contain;
}

.vs {
    font-size: 24px;
    font-weight: bold;
    color: #777;
}

/* Result and scoreboard */
#result {
    font-size: 20px;
    font-weight: bold;
}

/* History table styling */
table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 15px;
}

th, td {
    border: 1px solid #ccc;
    padding: 10px;
    text-align: center;
}

th {
    background-color: #1b4f72;
    color: white;
}

/* Footer styling */
footer {
    text-align: center;
    padding: 15px;
    color: #666;
    font-size: 14px;
}