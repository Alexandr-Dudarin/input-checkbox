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

document.addEventListener('DOMContentLoaded', () => {
    const myForm = document.getElementById('myForm');
    const outputBlock = document.getElementById('output-block');
    const dataList = document.getElementById('data-list');

    myForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(myForm);
        let outputHtml = '';

        for (const [name, value] of formData.entries()) {
            outputHtml += `<li><b>${name}:</b> ${value}</li>`;
        }

        dataList.innerHTML = outputHtml;
    });
});