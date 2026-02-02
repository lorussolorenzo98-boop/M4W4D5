//selezione  elementi del DOM
const inputSearch = document.getElementById('inputSearch');
const searchBtn = document.getElementById('searchBtn');
const appendDivCard = document.getElementById('appendDivCard');
const loading = document.getElementById('loading');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
let count = 0;
cartCount.innerText = count;
const emptyCart = document.getElementById('emptyCart');
//evento che filtra la ricerca in base all'input dell'utente
inputSearch.addEventListener('input', function() {
    const query = inputSearch.value;  
    let filtered; 
    if (query.length > 3) {
        filtered = allproducts.filter (product => product.name.toLowerCase().includes(query.toLowerCase()))
    } else {
        filtered = allproducts
    }
    appendDivCard.innerHTML = '';
    arrayProducts(filtered)
})
//creiamo una variabile  globale che contiene tutti i risultati della fecth,
//così poi la ricerca può filtrare senza rifarla.
let allproducts = [];
//creare una funzione che fa la fetch dei prodotti
function getProducts() {
    loading.classList.remove('d-none');
    appendDivCard.innerHTML = '';
    fetch('https://striveschool-api.herokuapp.com/api/product/', {
        headers: {
            "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg",
        },
    })
        .then((response) => response.json())
        .then((data) => {
            allproducts = data
            arrayProducts(data)
        })
        .catch((err) => console.log(err))
        .finally(() => {
            loading.classList.add('d-none');
        });
}
getProducts();

//creare una funzione che riceve i dati della fetch e fa il ciclo sull'array
function arrayProducts(products) {
    const productsCard = products.map(product => cardProducts(product))
    productsCard.forEach(productCard => {
        appendDivCard.appendChild(productCard)
    })
}
//creare una funzione che crea gli item ricevendo i singoli elementi dell'array
function cardProducts({ _id, name, description, brand, imageUrl, price }) {
  const col = document.createElement('div');
  col.classList.add('col');
  const card = document.createElement('div');
  card.classList.add('card', 'h-100', 'product-card');
  col.appendChild(card);
  const imgCard = document.createElement('img');
  imgCard.classList.add('card-img-top', 'product-img');
  imgCard.src = imageUrl;
  imgCard.alt = name;
  card.appendChild(imgCard);
  const cardBody = document.createElement('div');
  cardBody.classList.add('card-body', 'd-flex', 'flex-column');
  card.appendChild(cardBody);
  const h5 = document.createElement('h5');
  h5.classList.add('product-title');
  h5.innerText = name;
  cardBody.appendChild(h5);
  const pBrand = document.createElement('p');
  pBrand.classList.add('product-brand');
  pBrand.innerText = brand;
  cardBody.appendChild(pBrand);
  const pDescription = document.createElement('p');
  pDescription.classList.add('product-desc');
  pDescription.innerText = description;
  cardBody.appendChild(pDescription);
  const pPrice = document.createElement('h6');
  pPrice.classList.add('product-price');
  pPrice.innerText = '€' + price;
  cardBody.appendChild(pPrice);
  const actions = document.createElement('div');
  actions.classList.add('product-actions');
  const info = document.createElement('a');
  info.innerText = 'Dettagli';
  info.href = `detailsFront.html?id=${_id}`;
  info.classList.add('btn', 'btn-sm', 'btn-outline-dark');
  info.style.width = 'fit-content';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.classList.add('btn', 'btn-sm', 'btn-dark','add-to-cart-btn');
  btn.innerText = 'Aggiungi al carrello';
  actions.appendChild(info);
  actions.appendChild(btn);
  cardBody.appendChild(actions);
  //ogni prodotto ha il bottone per aggiungere il prodotto al carrello
  //logica carrello
  btn.addEventListener('click', () => {
    const itemDiv = document.createElement('div');
    itemDiv.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'gap-2', 'py-2', 'border-bottom');
    const itemInfo = document.createElement('div');
    itemInfo.innerHTML = `
      <div class="small fw-semibold">${name}</div>
      <div class="small text-secondary">€${price}</div>
    `;
    itemDiv.appendChild(itemInfo);
    const removeFromCart = document.createElement('button');
    removeFromCart.type = 'button';
    removeFromCart.classList.add('btn', 'btn-sm', 'btn-outline-danger');
    removeFromCart.innerText = 'Rimuovi';
    itemDiv.appendChild(removeFromCart);
    cartItems.appendChild(itemDiv);
    count++;
    cartCount.innerText = count;
    btn.innerText = 'Prodotto aggiunto';
    btn.disabled = true;
    btn.classList.remove('btn-dark');
    btn.classList.add('btn-success');
    card.classList.add('border', 'border-success');
    removeFromCart.addEventListener('click', () => {
      itemDiv.remove();
      count--;
      cartCount.innerText = count;
      btn.disabled = false;
      btn.innerText = 'Aggiungi al carrello';
      btn.classList.remove('btn-success');
      btn.classList.add('btn-dark');
      card.classList.remove('border', 'border-success');
    });
  });
  return col;
}
//logica per svuotare il carrello
emptyCart.addEventListener('click', () => {
  cartItems.innerHTML = '';
  count = 0;
  cartCount.innerText = count;
  const allCards = document.querySelectorAll('.product-card');
  allCards.forEach((card) => {
    card.classList.remove('border', 'border-success');
    const addBtn = card.querySelector('.add-to-cart-btn');
    if (!addBtn) return;
    addBtn.disabled = false;
    addBtn.innerText = 'Aggiungi al carrello';
    addBtn.classList.remove('btn-success');
    addBtn.classList.add('btn-dark');
  });
});

//ogni card ha un bottone per visualizzare i dettagli del prodotto.
//pagina html separata