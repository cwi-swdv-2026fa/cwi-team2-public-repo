//this will grab literally all buttons meaning any non product button with an id could accidentally end up in the cart
let buttons = document.querySelectorAll("button");

//automatically set up cookie if doesn't already exist
if (!document.cookie.split("; ").some(cookie => cookie.startsWith("cart="))) {
    document.cookie = "cart=[]; path=/";
}

//listen for button clicks and add item to cart when clicked
buttons.forEach(button => {
    button.addEventListener("click", function() {
        addToCart(button.id);
    });
});

//add new item to cookie
function addToCart(productID) {
    try{
        //array of cookies
        let cookies = document.cookie.split("; ")
        //cart cookie as string
        let currCart = cookies.find(cookie => cookie.startsWith("cart="));
        let cartItems = [];
        try {
            cartItems = currCart ? JSON.parse(currCart.split("=")[1]) : [];
        } catch (e) { //will empty the cart! :(
            cartItems = []
        }
        cartItems.push(productID);
        document.cookie = "cart=" + JSON.stringify(cartItems) + "; path=/";
    } catch (e) {
        console.error(e);
    }
}