const containerEl = document.querySelector(".container");

// Generate 30 color boxes
for (let index = 0; index < 30; index++) {
    const colorContainerEl = document.createElement("div");
    colorContainerEl.classList.add("color-container");
    containerEl.appendChild(colorContainerEl);
}

// Select all color boxes
const colorContainerEls = document.querySelectorAll(".color-container");

// Function to generate random colors
function generateColors() {
    colorContainerEls.forEach((colorContainerEl) => {
        const newColorCode = randomColor();
        colorContainerEl.style.backgroundColor = "#" + newColorCode;
        colorContainerEl.innerText = "#" + newColorCode;
    });
}

// Function to create a random color code
function randomColor() {
    const chars = "0123456789abcdef"; // Corrected to include f.
    const colorCodeLength = 6;
    let colorCode = "";
    
    for (let index = 0; index < colorCodeLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        colorCode += chars[randomNum]; // No need to use substring
    }
    
    return colorCode;
}

// Call the function to generate colors when the script loads
generateColors();
