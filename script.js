// Get DOM elements
const currentColorText = document.getElementById('currentColorText');
const colorPicker = document.getElementById('colorPicker');
const body = document.body;


//color buttons
const colorButtons = document.querySelectorAll('.color-btn');
const presetButtons = document.querySelectorAll('.preset-btn');
const customColorBtn = document.getElementById('customColorBtn');


// Gradient buttons
const gradient1 = document.getElementById('gradient1');
const gradient2 = document.getElementById('gradient2');
const gradient3 = document.getElementById('gradient3');


// Reset button
const resetBtn = document.getElementById('resetBtn');


// Update current color display
function updateCurrentColor(color) {
    currentColorText.textContent = color;
}


// Set solid background color
function setSolidColor(color) {
    //set the background color
    body.style.background = color;
    updateCurrentColor(color);
}


// Set gradient background color
function setGradientColor(color1, color2) {
    //set the gradient background
    const gradient = `linear-gradient(135deg, ${color1}, ${color2})`;
    body.style.background = gradient;
    updateCurrentColor(`${color1} to ${color2}`);
}


// Event listeners for color buttons
colorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const color = button.getAttribute('data-color');
        setSolidColor(color);
    });
});


// Event listeners for preset buttons
presetButtons.forEach(button => {
    button.addEventListener('click', () => {
        const color = button.getAttribute('data-color');
        setSolidColor(color);
    });
});


// Event listener for custom color button
customColorBtn.addEventListener('click', () => {
    const color = colorPicker.value;
    setSolidColor(color);
});


// Event listeners for gradient buttons
gradient1.addEventListener('click', () => {
    setGradientColor('#6a11cb', '#2575fc');
});


gradient2.addEventListener('click', () => {
    setGradientColor('#ff416c', '#ff4b2b');
});


gradient3.addEventListener('click', () => {
    setGradientColor('#00b09b', '#96c93d');
});


// Event listener for reset button
resetBtn.addEventListener('click', () => {
    setSolidColor('#f0f8ff');
});

// Initialize with default color
updateCurrentColor('#f0f8ff');
body.style.background = '#f0f8ff';
