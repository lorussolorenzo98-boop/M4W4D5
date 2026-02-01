//selezione  elementi del DOM
const appendDivCard = document.getElementById('appendDivCard');

//creare una funzione che fa la fetch dei prodotti
function getProducts() {
    fetch('https://striveschool-api.herokuapp.com/api/product/', {
        headers: {
            "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg",
        },
    })
        .then((response) => response.json())
        .then((data) => arrayProducts(data))
        .catch((err) => console.log(err))
}

getProducts();
//creare una funzione che riceve i dati della fetch e fa il ciclo sull'array
function arrayProducts(products) {
    const productsCard = products.map(product =>cardProducts(product))
    productsCard.forEach(productCard => {
        appendDivCard.appendChild(productCard)
    })
}
//creare una funzione che crea gli item ricevedno i singoli elementi dell'array
function cardProducts({ _id, name, description, brand, imageUrl, price }) {
    const div = document.createElement('div');
    div.classList.add('card');
    div.style.width ='18rem';
    const imgCard = document.createElement('img');
    imgCard.classList.add('card-img-top');
    imgCard.src = imageUrl;
    imgCard.alt = name;
    div.appendChild(imgCard);
    const cardBody = document.createElement('div');
    cardBody.classList.add('card-body');
    div.appendChild(cardBody);
    const h5 = document.createElement('h5');
    h5.classList.add('card-title');
    h5.innerText = name;
    cardBody.appendChild(h5);
    const pBrand = document.createElement('p');
    pBrand.classList.add('card-text');
    pBrand.innerText= brand;
    cardBody.appendChild(pBrand);
    const pDescription = document.createElement('p');
    pDescription.classList.add('card-text');
    pDescription.innerText= description;
    cardBody.appendChild(pDescription);
    const pPrice = document.createElement('h6');
    pPrice.classList.add('card-title');
    pPrice.innerText= '€'+ price;
    cardBody.appendChild(pPrice);
    const info = document.createElement('a');
    info.innerText = 'Dettagli';
    info.href = `detailsFront.html?id=${_id}`;
    info.classList.add = ('btn', 'btn-sm', 'me-2');
    cardBody.appendChild(info);
    const br = document.createElement('br');
    cardBody.appendChild(br);
    const btn = document.createElement('button');
    btn.classList.add('btn');
    btn.classList.add('btn-primary');
    btn.innerText = 'Aggiungi al carrello';
    cardBody.appendChild(btn);
    return div;
}


//ogni prodotto ha il bottone per aggiungere il prodotto al carrello
//aggiungere logica carrello e il conteggio degli item

//ogni card ha un bottone per visualizzare i dettagli del prodotto. 
//pagina html separata