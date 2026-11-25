
const productForm = document.getElementById('productForm');
const productList = document.getElementById('productList');
const addProductButton = document.getElementById('addProductButton');

// Skapa formulär
const form = document.createElement('form');
productForm.appendChild(form);

// Skapa formulärfält
function createInput(label, id, type = 'text') {
    const element = document.createElement(type === 'textarea' ? 'textarea' : 'input');
    const labelElement = document.createElement('label');

    labelElement.textContent = label;
    labelElement.htmlFor = id;
    element.id = id;
    if (type !== 'textarea') {
      element.type = type;
    }
    element.placeholder = label;

    form.append(labelElement, element);
    return element;
}

const nameInput = createInput('Produktnamn', 'name');
const priceInput = createInput('Pris', 'price', 'number');
const skuInput = createInput('SKU', 'sku');
const descriptionInput = createInput('Beskrivning', 'description', 'textarea');

// Skapa tabell
const table = document.createElement('table');
const thead = document.createElement('thead');
const tbody = document.createElement('tbody');
const headerRow = document.createElement('tr');

['Produktnamn', 'Pris', 'SKU', 'Beskrivning', 'Åtgärder'].forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
});

thead.appendChild(headerRow);
table.append(thead, tbody);
productList.appendChild(table);

// Lägg till produkt i tabellen
function addProductToTable(product) {
    const row = document.createElement('tr');
    row.dataset.id = product.id;

    [product.name, product.price, product.sku, product.description].forEach(value => {
        const td = document.createElement('td');
        td.textContent = value;
        row.appendChild(td);
    });

    const cell = document.createElement('td');
    const button = document.createElement('button');
    button.textContent = '🗑️';
    button.title = 'Ta bort produkt';
    button.setAttribute('aria-label', 'Ta bort produkt');
    button.addEventListener('click', () => deleteProduct(product.id));

    cell.appendChild(button);
    row.appendChild(cell);
    tbody.appendChild(row);
}

// Lägg till produkt
addProductButton.addEventListener('click', async () => {
    const product = {
        name: nameInput.value.trim(),
        price: Number(priceInput.value),
        sku: skuInput.value.trim(),
        description: descriptionInput.value.trim()
    };

    if (!product.name || !product.sku || !product.description ||
        !Number.isFinite(product.price) || product.price <= 0) {
        alert('Fyll i alla fält och ange ett pris större än 0.');
        return;
    }

    try {
        const response = await fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });

        if (!response.ok) throw new Error('Kunde inte lägga till produkten.');

        addProductToTable(await response.json());
        form.reset();

    } catch (error) {
        console.error(error);
        alert('Ett fel uppstod när produkten skulle läggas till.');
    }
});

// Radera produkt
async function deleteProduct(id) {
    if (!confirm('Vill du verkligen ta bort produkten?')) {
        return;
    }

    try {
        const response = await fetch(`/api/products/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Kunde inte ta bort produkten.');
        }

        // Ta bort produktraden från tabellen
        const row = tbody.querySelector(`tr[data-id="${id}"]`);

        if (row) {
            row.remove();
        }

    } catch (error) {
        console.error(error);
        alert('Ett fel uppstod när produkten skulle tas bort.');
    }
}
