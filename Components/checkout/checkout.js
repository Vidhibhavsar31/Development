document.addEventListener("DOMContentLoaded", function () {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let orderItems = document.getElementById("order-items");
  let subtotal = 0;

  cart.forEach(item => {
    let div = document.createElement("div");
    div.classList.add("d-flex", "justify-content-between", "mb-2");
    const quantity = item.quantity || 1;
    const lineTotal = (item.price * quantity).toFixed(2);
    const imageSrc = item.image || "";

    div.innerHTML = `
      <div class="d-flex align-items-center gap-2">
        ${imageSrc ? `<img src="${imageSrc}" alt="${item.name}" style="width:50px;height:50px;object-fit:cover;border-radius:4px;">` : ""}
        <span>${item.name} x ${quantity}</span>
      </div>
      <span>$${lineTotal}</span>`;
    orderItems.appendChild(div);
    subtotal += item.price * quantity;
  });

  document.getElementById("subtotal").textContent = "$" + subtotal.toFixed(2);
  document.getElementById("total").textContent = "$" + subtotal.toFixed(2);

 document.getElementById("place-order").addEventListener("click", function () {
    let form = document.querySelector("form");

    // HTML5 form validation check
    if (!form.checkValidity()) {
      form.reportValidity(); // show validation messages
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Order placed successfully!");
    localStorage.removeItem("cart");

    // Clear the displayed items
    orderItems.innerHTML = "";
    document.getElementById("subtotal").textContent = "$0.00";
    document.getElementById("total").textContent = "$0.00";

    // Optionally, show a success message on the page
    let successMsg = document.createElement("p");
    successMsg.textContent = "Thank you! Your order has been placed.";
    successMsg.classList.add("text-success", "fw-bold", "mt-3");
    orderItems.parentElement.appendChild(successMsg);
  });
});
