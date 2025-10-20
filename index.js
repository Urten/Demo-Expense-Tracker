const ul = document.querySelector('ul');
const form = document.querySelector('form');

function createListItem(data) {
    const li = document.createElement('li');

    const text = document.createTextNode(`Expense: Rs.${data.expense}, Description: ${data.description}, Category: ${data.category} `);
    const deleteBtn = document.createElement('button');
    const editBtn = document.createElement('button');

    deleteBtn.textContent = 'Delete';
    editBtn.textContent = 'Edit';

    deleteBtn.addEventListener('click', () => deleteData(li, data));
    editBtn.addEventListener('click', () => editData(li, data));

    li.appendChild(text);
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    ul.appendChild(li);
}

function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log('Form submitted:', data);

    const stored = JSON.parse(localStorage.getItem('formData')) || [];
    stored.push(data);
    localStorage.setItem('formData', JSON.stringify(stored));

    createListItem(data);
    form.reset();
}

function deleteData(li, data) {
    ul.removeChild(li);
    const storedData = JSON.parse(localStorage.getItem('formData')) || [];
    const updatedData = storedData.filter(item => !(item.description === data.description && item.expense === data.expense && item.category === data.category));
    localStorage.setItem('formData', JSON.stringify(updatedData));
}

function editData(li, data) {
    ul.removeChild(li);
    form.expense.value = data.expense;
    form.description.value = data.description;
    form.category.value = data.category;
    const storedData = JSON.parse(localStorage.getItem('formData')) || [];
    const updatedData = storedData.filter(item => !(item.description === data.description && item.expense === data.expense && item.category === data.category));
    localStorage.setItem('formData', JSON.stringify(updatedData));
}

function renderStored() {
    const stored = JSON.parse(localStorage.getItem('formData')) || [];
    stored.forEach(createListItem);
}

window.handleSubmit = handleSubmit;
document.addEventListener('DOMContentLoaded', renderStored);