// shoppingCart.js
// A very ugly, mixed-style shopping cart implementation
// BEFORE

let cart = [];
let discountApplied = false;

function addItem(id, name, price, qty) {
  let exists = false;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + qty;
      exists = true;
      break;
    }
  }
  if (!exists) {
    cart.push({ id: id, name: name, price: price, qty: qty });
  }
}

function removeItem(id) {
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }
}

function getTotal() {
  let sum = 0;
  for (let i = 0; i < cart.length; i++) {
    sum += cart[i].price * cart[i].qty;
  }
  if (discountApplied) {
    sum = sum - sum * 0.1;
  }
  return parseFloat(sum.toFixed(2));
}

function applyDiscount(code) {
  if (code === "SUMMER10") {
    discountApplied = true;
  } else if (code === "FREESHIP") {
    console.log("This code is for shipping, not implemented");
  } else {
    console.log("Invalid discount code");
  }
}

function printCart() {
  console.log("------ CART ------");
  for (let i = 0; i < cart.length; i++) {
    console.log(cart[i].name + " x" + cart[i].qty + " = $" + (cart[i].price * cart[i].qty));
  }
  console.log("TOTAL: $" + getTotal());
}

function _reset() {
  cart = [];
  discountApplied = false;
}

module.exports = {
  addItem,
  removeItem,
  getTotal,
  applyDiscount,
  printCart,
  _reset,
  _getCart: () => cart,
};
