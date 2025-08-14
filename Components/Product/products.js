// Function to generate star rating
function getStarRating(rating) {
  return '★'.repeat(rating);
}

// Load products from JSON file
fetch('./products.json')
  .then(response => response.json())
  .then(products => {
    const container = document.getElementById('product-container');
    
    const limitedProducts = products.slice(0, 8);

    limitedProducts.forEach(product => {
      const col = document.createElement('div');
      col.className = 'col-md-3';

      // Add product card HTML
      col.innerHTML = `
        <div class="card text-center position-relative" style="overflow: hidden;">
          <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 280px; object-fit: cover;">
          
          <!-- Wishlist & View Buttons -->
          <div class="position-absolute top-0 end-0 m-2 d-flex flex-column gap-1">
            <i class="bi bi-heart fs-5 text-secondary wishlist-btn" role="button"></i>
            <i class="bi bi-eye fs-5 text-secondary view-btn" role="button"></i>
          </div>

          <div class="card-body">
            <h6>${product.name}</h6>
            <p><strong>${product.price}</strong> <del class="text-muted">${product.originalPrice}</del></p>
            <small class="text-warning">${getStarRating(product.rating)}</small>
            <button class="btn btn-dark w-100 mt-3 add-to-cart-btn" style="opacity: 0;">Add To Cart</button>
          </div>
        </div>
      `;

      container.appendChild(col);

      const card = col.querySelector('.card');
      const cartBtn = col.querySelector('.add-to-cart-btn');
      const heartBtn = col.querySelector('.wishlist-btn');
      const eyeBtn = col.querySelector('.view-btn');

      card.addEventListener('mouseenter', () => cartBtn.style.opacity = '1');
      card.addEventListener('mouseleave', () => cartBtn.style.opacity = '0');
 
      cartBtn.addEventListener('click', () => {  
        let cart = JSON.parse(localStorage.getItem('cart')) || [];  
        let item = cart.find(i => i.name === product.name);  

        if (item) {  
          item.quantity++;  
        } else {
          cart.push({ ...product, quantity: 1 }); 
        }

        localStorage.setItem('cart', JSON.stringify(cart));  
        alert(`${product.name} added to cart!`);  
        cartBtn.style.opacity = '0';  
      });

      // Add product to wishlist
      heartBtn.addEventListener('click', () => {  
        let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];  
        if (!wishlist.some(i => i.name === product.name)) {  
          wishlist.push(product);  
          localStorage.setItem('wishlist', JSON.stringify(wishlist));  
          heartBtn.classList.replace('text-secondary', 'text-danger'); 
          alert(`${product.name} added to wishlist!`); 
        } else {
          alert(`${product.name} is already in wishlist!`); 
        }
      });

      eyeBtn.addEventListener('click', () => {  
        alert(`View details of ${product.name}`); 
      });
    });
  })
  .catch(error => {
    console.error('Failed to load products:', error);
  });
