function displayWishlist() {
  const wishlistContainer = document.getElementById('wishlist-container');
  const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

  if (wishlist.length === 0) {
    wishlistContainer.innerHTML = '<p>Your wishlist is empty.</p>';
    return;
  }

  wishlistContainer.innerHTML = ''; 

  wishlist.forEach((product, index) => {
    const col = document.createElement('div');
    col.className = 'col-md-3';

    col.innerHTML = `
      <div class="card h-100 text-center">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
        <div class="card-body d-flex flex-column">
          <h6 class="card-title">${product.name}</h6>
          <p class="card-text">$${product.price}</p>
          <div class="mt-auto">
            <button class="btn btn-success btn-sm me-2 add-to-cart-btn" data-index="${index}">Add to Cart</button>
            <button class="btn btn-danger btn-sm remove-btn" data-index="${index}">Remove</button>
          </div>
        </div>
      </div>
    `;

    wishlistContainer.appendChild(col);
  });

  // Remove item from wishlist
  document.querySelectorAll('.remove-btn').forEach(button => { 
    button.addEventListener('click', e => {  
      const idx = parseInt(e.target.getAttribute('data-index'));  
      removeFromWishlist(idx);
    });
  });

  // Add item to cart
  document.querySelectorAll('.add-to-cart-btn').forEach(button => { 
    button.addEventListener('click', e => {  
      const idx = parseInt(e.target.getAttribute('data-index'));  
      addToCart(idx);  
    });
  });
}

function removeFromWishlist(index) {  
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];  
  wishlist.splice(index, 1);
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  displayWishlist();
}

function addToCart(index) {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  const productToAdd = wishlist[index];

  cart.push(productToAdd);

  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart!');
}
window.onload = displayWishlist; 
