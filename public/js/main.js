// Hämta HTML-element

const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');
const addProductButton = document.getElementById('addProductButton');

const form = document.createElement('form');
productForm.appendChild(form);


// Skapa formulär

function createInput(label, id, type = 'text') {
    const input = document.createElement(
        type === 'textarea' ? 'textarea' : 'input'
    );

    const labelElement = document.createElement('label');

    labelElement.textContent = label;
    labelElement.htmlFor = id;

    input.id = id;
    input.placeholder = label;

    if (type !== 'textarea') {
        input.type = type;
    }
    if (type === 'number') {
    input.step = '0.01';
}

    form.append(labelElement, input);
    return input;
}

const nameInput = createInput('Produktnamn', 'name');
const priceInput = createInput('Pris', 'price', 'number');
const skuInput = createInput('SKU', 'sku');
const descriptionInput = createInput('Beskrivning', 'description', 'textarea');


// Skapa tabell

const table = document.createElement('table');
const tbody = document.createElement('tbody');

const thead = document.createElement('thead');
const headerRow = document.createElement('tr');

['Produktnamn', 'Pris', 'SKU', 'Beskrivning', 'Åtgärder'].forEach(title => {
    const th = document.createElement('th');
    th.textContent = title;
    headerRow.appendChild(th);
});

thead.appendChild(headerRow);
table.append(thead, tbody);
productList.appendChild(table);


// hantera produkter

function addProductToTable(product) {
    const row = document.createElement('tr');
    row.dataset.id = product.id;

    [product.name, product.price, product.sku, product.description].forEach(value => {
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


function getFormData() {
    return {
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
        sku: skuInput.value.trim(),
        description: descriptionInput.value.trim()
    };
}

function validateProduct(product) {
    if (
        !product.name ||
        !product.sku ||
        !product.description ||
        !Number.isFinite(product.price) ||
        product.price <= 0
    ) {
        alert('Fyll i alla fält och ange ett pris större än 0.');
        return false;
    }

    return true;
}


addProductButton.addEventListener('click', async () => {
    const product = getFormData();

    if (!validateProduct(product)) return;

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
            throw new Error('Kunde inte spara produkten.');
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


function editProduct(product) {
    nameInput.value = product.name;
    priceInput.value = product.price;
    skuInput.value = product.sku;
    descriptionInput.value = product.description;

    form.dataset.editId = product.id;
    addProductButton.textContent = 'Spara ändringar';
}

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


// Hämta produkter från db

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


// Start
loadProducts();