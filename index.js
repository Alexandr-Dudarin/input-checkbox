const checkbox = document.getElementById('myCheckbox');
const valueDisplay = document.getElementById('checkboxValue');

function updateValueDisplay() {
  if (checkbox.checked) {
    valueDisplay.textContent = `Чекбокс выбран. Значение: ${checkbox.value}`;
  } else {
    valueDisplay.textContent = 'Чекбокс не выбран.';
  }
}

updateValueDisplay();

checkbox.addEventListener('change', updateValueDisplay);