// Select Elements
const title = document.querySelector("#title");
const description = document.querySelector("#description");
const container = document.querySelector("#container");
const dropdownMenu = document.querySelector("#dropdownMenu");

// Change Text
document.querySelector("#textBtn")
.addEventListener("click", () => {
    description.textContent = "Aayush";
});

// Change Color
document.querySelector("#colorBtn")
.addEventListener("click", () => {
    title.style.color = "#1ab4a7";
});

// Add Card
document.querySelector("#cardBtn")
.addEventListener("click", () => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.textContent = "New Card Created!";
    container.appendChild(card);
});

// Toggle Dark Mode
document.querySelector("#themeBtn")
.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Close Alert
document.querySelector("#closeAlert")
.addEventListener("click", () => {
    document.querySelector("#alertBox").style.display = "none";
});

// Dropdown Toggle
document.querySelector("#menuBtn")
.addEventListener("click", () => {
    dropdownMenu.style.display =
        dropdownMenu.style.display === "block" ? "none" : "block";
});
