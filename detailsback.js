//prendere ID dalla querystring
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

//selezione elementi del DOM
const editForm = document.getElementById('editForm');
const nameInput = document.getElementById('name');
const descriptionInput = document.getElementById('description');
const brandInput = document.getElementById('brand');
const imageUrlInput = document.getElementById('imageUrl');
const priceInput = document.getElementById('price');
const loading = document.getElementById('loading');
const successAlert = document.getElementById('successAlert');
const errorAlert = document.getElementById('errorAlert');

//salvo il tokern in una variabile (volendo potremmo anche non farlo ma è più comodo)
const token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg";

//creare una funzione che carica il prodotto da visualizzare/modificare

async function loadProduct() {
    loading.classList.remove('d-none');
    try {
        if (!productId) throw new Error(`E' stato riscontrato un errore nel caricamento del prodotto. Riprovare. `);
        const response = await fetch(`https://striveschool-api.herokuapp.com/api/product/${productId}`, {
            headers: {
                "Authorization": token
            }
        });
        if (!response.ok) throw new Error(`C'è stato un errore nel caricamento del prodotto. Riprovare`);
        const product = await response.json();
        nameInput.value = product.name;
        descriptionInput.value = product.description;
        brandInput.value = product.brand;
        imageUrlInput.value = product.imageUrl;
        priceInput.value = product.price;
    } catch (err) {
        console.log(err);
        errorAlert.classList.remove('d-none');
        errorAlert.innerText = 'Errore: impossibile caricare il prodotto.';
    }
    finally {
        loading.classList.add('d-none');
    }
}
loadProduct();

//creare la funzione che fa il put e salva le modifiche
editForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const body = {
        name: nameInput.value,
        description: descriptionInput.value,
        brand: brandInput.value,
        imageUrl: imageUrlInput.value,
        price: Number(priceInput.value)
    };
    try {
        const response = await fetch(`https://striveschool-api.herokuapp.com/api/product/${productId}`, {
            method: "PUT",
            headers: {
                "Authorization": token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) throw new Error('PUT failed');
        errorAlert.classList.add('d-none');
        successAlert.classList.remove('d-none');

        setTimeout(() => {
            successAlert.classList.add('d-none');
        }, 3000);

    } catch (err) {
        console.log(err);
        successAlert.classList.add('d-none');
        errorAlert.classList.remove('d-none');
        errorAlert.innerText = 'Errore: aggiornamento non riuscito.';
    }
});
