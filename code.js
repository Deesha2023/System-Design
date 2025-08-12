// Generate a random hex color
const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16);

// Example usage
console.log("Your random color is:", randomColor());
document.body.style.backgroundColor = randomColor(); // Changes page background
