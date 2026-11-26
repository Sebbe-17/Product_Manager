// HTML

const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');
const addProductButton = document.getElementById('addProductButton');

const form = document.createElement('form');
productForm.appendChild(form);


// Formulär
// 1.
function createInput(label, id, type = 'text') {
    const input = document.createElement(
        type === 'textarea' ? 'textarea' : 'input'
    );

    const labelElement = document.createElement('label');

    labelElement.textContent = label;
    labelElement.htmlFor = id;

    input.id = id;
    input.placeholder = label;
    input.required = true;

    if (type !== 'textarea') {
        input.type = type;
    }
    if (type === 'number') {
        input.step = '0.01';
        input.min = '0.01';
}

    form.append(labelElement, input);
    return input;
}

// 2.
const nameInput = createInput('Produktnamn', 'name');
const priceInput = createInput('Pris', 'price', 'number');
const skuInput = createInput('SKU', 'sku');
const descriptionInput = createInput('Beskrivning', 'description', 'textarea');
form.appendChild(addProductButton);
addProductButton.type = 'submit';


// Tabell

const table = document.createElement('table');
const tbody = document.createElement('tbody');

const thead = document.createElement('thead');
const headerRow = document.createElement('tr');

['Produktnamn', 'SKU', 'Pris', 'Åtgärder'].forEach(title => {
    const th = document.createElement('th');
    th.textContent = title;
    headerRow.appendChild(th);
});

thead.appendChild(headerRow);
table.append(thead, tbody);
productList.appendChild(table);


// Produkter
// 1. 
function addProductToTable(product) {
    const row = document.createElement('tr');
    row.dataset.id = product.id;

    [product.name, product.sku, product.price].forEach(value => {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.appendChild(cell);
    });

    const actions = document.createElement('td');

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.textContent = '✏️';
    editButton.title = 'Redigera produkt';
    editButton.addEventListener('click', () => editProduct(product));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = '🗑️';
    deleteButton.title = 'Ta bort produkt';
    deleteButton.addEventListener('click', () => deleteProduct(product.id));

    actions.append(editButton, deleteButton);
    row.appendChild(actions);
    tbody.appendChild(row);
}

// 2.
function getFormData() {
    return {
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
        sku: skuInput.value.trim(),
        description: descriptionInput.value.trim()
    };
}


// 3.
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const product = getFormData();
    const editId = form.dataset.editId;

    try {
        const response = await fetch(
            editId ? `/api/products/${editId}` : '/api/products',
            {
                method: editId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Kunde inte spara produkten.');
        }

        const savedProduct = await response.json();

        if (editId) {
            await loadProducts();
        } else {
            addProductToTable(savedProduct);
        }

        form.reset();
        delete form.dataset.editId;
        addProductButton.textContent = 'Lägg till produkt';

    } catch (error) {
        console.error(error);
        alert('Ett fel uppstod när produkten skulle sparas.');
    }
});

// 4.
function editProduct(product) {
    nameInput.value = product.name;
    priceInput.value = product.price;
    skuInput.value = product.sku;
    descriptionInput.value = product.description;

    form.dataset.editId = product.id;
    addProductButton.textContent = 'Spara ändringar';
}

// 5.
async function deleteProduct(id) {
    if (!confirm('Vill du verkligen ta bort produkten?')) return;

    try {
        const response = await fetch(`/api/products/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Kunde inte ta bort produkten.');
        }

        tbody.querySelector(`tr[data-id="${id}"]`)?.remove();

    } catch (error) {
        console.error(error);
        alert('Ett fel uppstod när produkten skulle tas bort.');
    }
}


// api

async function loadProducts() {
    try {
        const response = await fetch('/api/products');

        if (!response.ok) {
            throw new Error('Kunde inte hämta produkter.');
        }

        const products = await response.json();

        tbody.innerHTML = '';

        products.forEach(addProductToTable);

    } catch (error) {
        console.error(error);
        alert('Ett fel uppstod när produkterna skulle hämtas.');
    }
}


loadProducts();