// PRENDO ID DALLA QUERYSTRING
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

//salvo il token in una variabile 
const token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc3YjIzODVkMGUyYzAwMTUzYmJjNGIiLCJpYXQiOjE3Njk0NTIwODgsImV4cCI6MTc3MDY2MTY4OH0.jlpt6PIef1BwNmH9a4RVUfoti5c1KZ820lhF21oShhg";

//selezione elementi del dom
const cardRow = document.getElementById('appendDivCard');
const errorAlert = document.getElementById('errorAlert');
const loading = document.getElementById('loading');

function formatPrice(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return value;
  return n.toFixed(2);
}

function renderProduct(product) {
  cardRow.innerHTML = `
    <div class="col-12">
      <div class="card border-0 shadow-lg overflow-hidden luxury-card">
        <div class="row g-0">
          <div class="col-lg-6 luxury-media">
            <img
              src="${product.imageUrl}"
              alt="${product.name}"
              class="w-100 h-100 object-fit-cover luxury-img"
              style="min-height: 420px;"
            />
          </div>
          <div class="col-lg-6">
            <div class="p-4 p-lg-5">
              <div class="d-flex align-items-center gap-2 mb-3">
                <span class="badge rounded-pill luxury-badge">Luxury Edition</span>
                <span class="text-uppercase luxury-brand">${product.brand}</span>
              </div>

              <h1 class="display-6 fw-semibold mb-2">${product.name}</h1>
              <p class="luxury-desc mb-4">${product.description}</p>

              <div class="d-flex flex-wrap gap-2 mb-4">
                <span class="luxury-chip">Eau de Parfum</span>
                <span class="luxury-chip">Long-lasting</span>
                <span class="luxury-chip">Unisex</span>
              </div>

              <div class="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
                <div>
                  <div class="text-uppercase small text-secondary">Prezzo</div>
                  <div class="h3 m-0 luxury-price">€ ${formatPrice(product.price)}</div>
                </div>

                <div class="d-flex gap-2">
                  <button class="btn btn-dark px-4 luxury-btn" type="button">Aggiungi al carrello</button>
                  <button class="btn btn-outline-secondary luxury-btn-outline" type="button">♡</button>
                </div>
              </div>

              <hr class="my-4">

              <div class="accordion accordion-flush" id="luxuryAccordion">
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#notes">
                      Note olfattive
                    </button>
                  </h2>
                  <div id="notes" class="accordion-collapse collapse show" data-bs-parent="#luxuryAccordion">
                    <div class="accordion-body text-secondary">
                      <ul class="mb-0">
                        <li>Testa: Bergamotto, Pepe rosa</li>
                        <li>Cuore: Gelsomino, Iris</li>
                        <li>Fondo: Ambra, Vaniglia</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#shipping">
                      Spedizione & Resi
                    </button>
                  </h2>
                  <div id="shipping" class="accordion-collapse collapse show" data-bs-parent="#luxuryAccordion">
                    <div class="accordion-body text-secondary">
                      Spedizione premium 24/48h. Reso entro 14 giorni (prodotto integro).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

//crea una funzione che carica i prodotti con l'id
async function loadProduct() {
  loading.classList.remove('d-none');
  try {
    if (!productId) throw new Error("Missing id in querystring");
    errorAlert.classList.add('d-none');
    loading.classList.remove('d-none');
    const response = await fetch(`https://striveschool-api.herokuapp.com/api/product/${productId}`, {
      headers: {
        "Authorization": token
      }
    });
    if (!response.ok) throw new Error("Errore GET prodotto");
    const product = await response.json();
    renderProduct(product);
  } catch (err) {
    console.log(err);
    errorAlert.classList.remove('d-none');
  } finally {
    loading.classList.add('d-none');
  }
}
loadProduct();