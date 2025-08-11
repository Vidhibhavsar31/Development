function getStarRating(rating) {
  return '★'.repeat(rating);
}

fetch('/Components/Product/products.json')
  .then(response => response.json())
  .then(products => {
    const container = document.getElementById('product-container');
    const limitedProducts = products.slice(0, 8);

    limitedProducts.forEach(product => {
      const col = document.createElement('div');
      col.className = 'col-md-3';

      col.innerHTML = `
        <div class="card position-relative text-center">
          <img src="${product.image}" alt="${product.name}" class="card-img-top" style="width: 100%; height: 280px; object-fit: cover;" />
          
          <div class="position-absolute top-0 end-0 m-2 d-flex flex-column gap-1">
            <i class="bi bi-heart fs-5 text-secondary" role="button" title="Add to Wishlist"></i>
            <i class="bi bi-eye fs-5 text-secondary" role="button" title="View Details"></i>
          </div>

          <div class="card-body">
            <h6>${product.name}</h6>
            <p class="mb-0"><strong>$${product.price}</strong> <del class="text-muted">$${product.originalPrice}</del></p>
            <small class="text-warning">${getStarRating(product.rating)}</small>

            <button class="btn btn-dark w-100 mt-3">Add To Cart</button>
          </div>
        </div>
      `;

      container.appendChild(col);
    });
  })
  .catch(error => {
    console.error('Error loading products:', error);
  });
