
let buttons = document.querySelectorAll(".add-to-cart");

//automatically set up cookie if doesn't already exist
if (!document.cookie.split("; ").some(cookie => cookie.startsWith("cart="))) {
    document.cookie = "cart=[]; path=/";
}

//listen for button clicks and add item to cart when clicked
buttons.forEach(button => {
    button.addEventListener("click", function() {
        addToCart(button.dataset.productId);
    });
});

//add new item to cookie
function addToCart(productID) {
    let cartItems = getCart();

    cartItems.push(productID);

    document.cookie = "cart=" + JSON.stringify(cartItems) + "; path=/";
}

//remove a given product from the cart
function removeFromCart(productID) {
    let cartItems = getCart();

    cartItems = cartItems.filter(id => id !== productID);

    document.cookie = "cart=" + JSON.stringify(cartItems) + "; path=/";
}

//remove a single instance of a given product from the cart
function removeOneFromCart(productID) {
    let cartItems = getCart();

    let index = cartItems.indexOf(productID);

    if (index !== -1) {
        cartItems.splice(index, 1);
    }

    document.cookie = "cart=" + JSON.stringify(cartItems) + "; path=/";
}

//get all items from the cookie as an array
function getCart() {
    //array of cookies
    let cookies = document.cookie.split("; ");
    //cart cookie as string
    let currCart = cookies.find(cookie => cookie.startsWith("cart="));

    if (!currCart) {
        return [];
    }

    try {
        return JSON.parse(currCart.split("=")[1]);
    } catch (e) {
        console.error(e);
        return [];
    }
}