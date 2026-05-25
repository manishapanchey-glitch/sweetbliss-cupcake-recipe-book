// Scroll to recipe on home page
function goToRecipe(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// Add item to cart
function addToCart(item) {

    // get old cart data
    var cart = localStorage.getItem("cart");

    if (cart == null) {
        cart = [];
    } else {
        cart = JSON.parse(cart);
    }

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(item + " added to cart!");
}

// Show cart items
function showCart() {

    var cart = localStorage.getItem("cart");

    if (cart == null) {
        document.getElementById("cartItems").innerHTML = "Cart is empty";
    } else {

        cart = JSON.parse(cart);

        var output = "";

        for (var i = 0; i < cart.length; i++) {

            if (cart[i] == "Chocolate Cupcake") {
                output += "<h3>Chocolate Cupcake</h3>";
                output += "<p>Ingredients: Cocoa powder, flour, sugar, eggs.</p>";
                output += "<p>Recipe: Bake at 180°C for 20 minutes.</p><hr>";
            }

            if (cart[i] == "Strawberry Cupcake") {
                output += "<h3>Strawberry Cupcake</h3>";
                output += "<p>Ingredients: Strawberry puree, flour, sugar.</p>";
                output += "<p>Recipe: Bake for 18 minutes.</p><hr>";
            }

            if (cart[i] == "Vanilla Cupcake") {
                output += "<h3>Vanilla Cupcake</h3>";
                output += "<p>Ingredients: Vanilla essence, butter, sugar.</p>";
                output += "<p>Recipe: Bake for 20 minutes.</p><hr>";
            }

            if (cart[i] == "Red Velvet Cupcake") {
                output += "<h3>Red Velvet Cupcake</h3>";
                output += "<p>Ingredients: Cocoa, red color, cream cheese.</p>";
                output += "<p>Recipe: Bake for 20 minutes.</p><hr>";
            }
        }

        document.getElementById("cartItems").innerHTML = output;
    }
}