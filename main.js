document.addEventListener('DOMContentLoaded', () => {
  fetch('/api/products')
    .then(res => res.json())
    .then(products => {
      const container = document.getElementById('products');
      container.innerHTML = products.map(p => `
        <div class="card">
          <img src="${p.imageUrl}" alt="${p.name}" style="width:100%;border-radius:10px;">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <p><strong>₹${p.price}</strong></p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      `).join('');
    });
});

function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(id);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert("Added to cart!");
}
