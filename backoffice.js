//VARIABILI GLOBALI
const nameInput = document.getElementById('name');
const descriptionInput = document.getElementById('description');
const brandInput = document.getElementById('brand');
const imageUrlInput = document.getElementById('imageUrl');
const priceInput = document.getElementById('price');
const addBtnInput = document.getElementById('addBtn');
const tbody = document.getElementById('tbody');
const successAlert = document.getElementById('successAlert');
const productForm = document.getElementById('productForm');
let productIdToDelete = null;
const loading = document.getElementById('loadingTable');
const deleteModalEl = document.getElementById('deleteModal');
const deleteModal = new bootstrap.Modal(deleteModalEl);
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const deleteProductNameEl = document.getElementById('deleteProductName');


//PER IL CREATE SUL BACKOFFICE --> si fa con il vebro post 
//creare un form sopra la tabella con gli input obbligatori per inserire un nuovo prodotto
//creare una funzione che prende gli input del form e li mette in un JSON che passiamo nel form
addBtnInput.addEventListener('click', async (event) => {
    event.preventDefault()
    const body = {
        name: nameInput.value,
        description: descriptionInput.value,
        brand: brandInput.value,
        imageUrl: imageUrlInput.value,
        price: Number(priceInput.value)
    }
    try {
        const response = await fetch('https://striveschool-api.herokuapp.com/api/product/', {
            headers: {
                "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg ",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
            method: 'POST'
        })
        if (!response.ok) {
            throw new Error('Errore nella creazione del prodotto')
        }
        successAlert.classList.remove('d-none');
        setTimeout(() => {
            successAlert.classList.add('d-none');
        }, 3000);
        productForm.reset();
        getProducts();
    } catch (error) {
        console.log(error);
    }
})



//PER IL GET DEI PRODOTTI
//creare una funzione che fa la fecth dei prodotti

function getProducts() {
    loading.classList.remove('d-none');
    fetch('https://striveschool-api.herokuapp.com/api/product/', {
        headers: {
            "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg",
        },
    })
        .then((response) => response.json())
        .then((data) => arrayProducts(data))
        .catch((err) => console.log(err))
        .finally(() => {
            loading.classList.add('d-none');
        });
}

getProducts();

//creare una funzione che fa il ciclo sull'array dei prodotti presi dalla funzione 1
function arrayProducts(products) {
    tbody.innerHTML = '';
    const productsRow = products.map(product => rowProducts(product))
    productsRow.forEach(productRow => {
        tbody.appendChild(productRow)
    })
}


//creare una funzione che renderizza in table row ogni elemento dell'array
function rowProducts({ _id, name, description, brand, imageUrl, price }) {
    const row = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.innerText = name;
    row.appendChild(tdName);
    const tdDescription = document.createElement('td');
    tdDescription.innerText = description;
    row.appendChild(tdDescription);
    const tdBrand = document.createElement('td');
    tdBrand.innerText = brand;
    row.appendChild(tdBrand);
    const tdImageUrl = document.createElement('td');
    tdImageUrl.innerText = imageUrl;
    row.appendChild(tdImageUrl);
    const tdPrice = document.createElement('td');
    tdPrice.innerText = price;
    row.appendChild(tdPrice);
    const tdAction = document.createElement('td');
    const editLink = document.createElement('a');
    editLink.innerText = 'Modifica';
    editLink.href = `detailsBack.html?id=${_id}`;
    editLink.classList.add('btn', 'btn-sm', 'btn-warning', 'me-2');
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Elimina';
    deleteBtn.type = 'button';
    deleteBtn.classList.add('btn', 'btn-sm', 'btn-danger');
    deleteBtn.addEventListener('click', () => {
        productIdToDelete = _id;
        deleteProductNameEl.innerText = name;
        deleteModal.show();
    });
    tdAction.appendChild(editLink);
    tdAction.appendChild(deleteBtn);
    row.appendChild(tdAction);
    return row;
}



//PER FARE L'UPDATE DI OGNI PRODOTTO
//su ogni riga della tabella (che rappresneta un proddotto) mettere un tasto 'MODIFICA' a fianco che tramite un href rimanda
//ad una pagina dettaglio con il form già compilato e la possibilità di modificarlo e salvare.



//PER IL DELETE
//ogni riga della tabella ha anche un pulsante per cancellare quel prodotto (fetch con verbo delete)
confirmDeleteBtn.addEventListener('click', async () => {
    if (!productIdToDelete) return;

    await deleteProduct(productIdToDelete); // la tua funzione DELETE
    productIdToDelete = null;

    deleteModal.hide();
});
async function deleteProduct(id) {
    const response = await fetch(`https://striveschool-api.herokuapp.com/api/product/${id}`, {
        method: 'DELETE',
        headers: {
            "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg",
            "Content-Type": "application/json"
        }
    });

    if (response.ok) {
        getProducts();
    } else {
        console.log('Delete failed');
    }
}


//EXTRA FACOLTATIVI
//getsire messaggi di errori e di successo
//fare uno spinner durante il caricamento
//fare la ricerca su back office e ecommmerce

