let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  alert(`${name} added to cart!`);
  localStorage.setItem('cart', JSON.stringify(cart));
}

window.onload = function() {
  const cartPage = document.getElementById('cart-items');
  if (cartPage) {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;
    savedCart.forEach(item => {
      const div = document.createElement('div');
      div.textContent = `${item.name} - $${item.price}`;
      cartPage.appendChild(div);
      total += item.price;
    });
    document.getElementById('cart-total').textContent = `Total: $${total.toFixed(2)}`;
  }
};
