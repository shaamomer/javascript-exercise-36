
const colorPicker = document.querySelector('#colorPicker');
const colorPreview = document.querySelector('#colorPreview');
const colorHistory = document.querySelector('#colorHistory');
const clearHistoryButton = document.querySelector('#clearHistoryButton');

// Event listener for color changes
colorPicker.addEventListener('input', ()=> {
    const choosedColor = colorPicker.value;
    colorPreview.style.backgroundColor = choosedColor;
    addColorHistory(choosedColor);
});

// Function to add the selected color to the history
function addColorHistory(color) {
    const li = document.createElement('li');
    li.textContent = color;
    li.style.color = color;
    colorHistory.appendChild(li);
}

// Event listener for clearing history
clearHistoryButton.addEventListener('click', function() {
    colorHistory.innerHTML = ''; 
});


