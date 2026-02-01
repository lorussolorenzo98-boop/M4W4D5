//prendere ID dalla querystring
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

//elementi del dom
const errorAlert = document.getElementById('errorAlert');
const appendDivCard = document.getElementById('appendDivCard');
//salvo il tokern in una variabile (volendo potremmo anche non farlo ma è più comodo)
const token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg";

//creare una funzione che carica il prodotto da visualizzare/modificare

async function loadProduct() {
    try {
        if (!productId) throw new Error(`E' stato riscontrato un errore nel caricamento del prodotto. Riprovare. `);
        const response = await fetch(`https://striveschool-api.herokuapp.com/api/product/${productId}`, {
            headers: {
                "Authorization": token
            }
        });
        if (!response.ok) throw new Error(`C'è stato un errore nel caricamento del prodotto. Riprovare`);
        const product = await response.json();
    } catch (err) {
        console.log(err);
        errorAlert.classList.remove('d-none');
        errorAlert.innerText = 'Errore: impossibile caricare il prodotto.';
    }
}
loadProduct();
