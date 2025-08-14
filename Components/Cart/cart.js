function loadCart() { 
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function formatPrice(num) {
  return num.toFixed(2);
}


function renderCart() {
  const cart = loadCart();
  const tbody = document.querySelector('#cart-table tbody');
  const summarySubtotalEl = document.getElementById('summary-subtotal');
  const summaryTotalEl = document.getElementById('summary-total');

  tbody.innerHTML = ''; 

  if (cart.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4">Your cart is empty.</td></tr>';
    summarySubtotalEl.textContent = '$0.00';
    summaryTotalEl.textContent = '$0.00';
    return;
  }

  let total = 0;

  cart.forEach((product, index) => {
    const quantity = product.quantity && product.quantity > 0 ? product.quantity : 1;
    const subtotal = product.price * quantity;
    total += subtotal;

    const tr = document.createElement('tr');

    // Product cell
    const tdProduct = document.createElement('td');
    tdProduct.style.display = 'flex';
    tdProduct.style.alignItems = 'center';
    tdProduct.style.gap = '10px';

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.name;
    img.style.height = '60px';
    img.style.width = '60px';
    img.style.objectFit = 'cover';

    const span = document.createElement('span');
    span.textContent = product.name;

    tdProduct.appendChild(img);
    tdProduct.appendChild(span);

    // Price cell
    const tdPrice = document.createElement('td');
    tdPrice.textContent = '$' + formatPrice(product.price);

    // Quantity input cell
    const tdQuantity = document.createElement('td');
    const inputQty = document.createElement('input');
    inputQty.type = 'number';
    inputQty.min = 1;
    inputQty.value = quantity;
    inputQty.style.width = '80px';
    inputQty.setAttribute('data-index', index);
    inputQty.classList.add('quantity-input');
    tdQuantity.appendChild(inputQty);

    // Subtotal cell
    const tdSubtotal = document.createElement('td');
    tdSubtotal.textContent = '$' + formatPrice(subtotal);
    tdSubtotal.classList.add('subtotal-cell');

    tr.appendChild(tdProduct);
    tr.appendChild(tdPrice);
    tr.appendChild(tdQuantity);
    tr.appendChild(tdSubtotal);

    tbody.appendChild(tr);
  });

  // Update Cart Summary
  summarySubtotalEl.textContent = '$' + formatPrice(total);
  summaryTotalEl.textContent = '$' + formatPrice(total); // Same as subtotal since shipping is free

  // Quantity change event
  document.querySelectorAll('.quantity-input').forEach(input => {
    input.addEventListener('change', function () {
      let val = parseInt(this.value);
      if (isNaN(val) || val < 1) {
        val = 1;
        this.value = 1;
      }
      const idx = parseInt(this.getAttribute('data-index'));
      const cart = loadCart();
      cart[idx].quantity = val;
      saveCart(cart);
      renderCart(); // re-render everything
    });
  });
}


// Run function when page loads
document.addEventListener('DOMContentLoaded', renderCart);
