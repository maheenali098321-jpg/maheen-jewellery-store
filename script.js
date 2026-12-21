
// MAHEEN JEWELLERY WEBSITE

// 1. Shopping Cart

// ADVANCED SHOPPING CART

let cart = [];

function addToCart(name, price) {

    const existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to your cart!");
}

function updateCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    if (cartTotal) {
        cartTotal.textContent = "$" + totalPrice.toFixed(2);
    }

    if (cartItems) {
        cartItems.innerHTML = "";

        cart.forEach((item, index) => {

            const product = document.createElement("div");

            product.innerHTML = `
                <p>
                    ${item.name} - $${item.price}
                    × ${item.quantity}
                </p>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            `;

            cartItems.appendChild(product);
        });
    }
}

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}

}

// 2. Wishlist
let wishlist = [];

function addToWishlist(name) {
    if (wishlist.includes(name)) {
        alert("Already in your wishlist!");
        return;
    }

    wishlist.push(name);
    alert(name + " added to your wishlist!");
}

// 3. Product Search
function searchProducts() {
    const searchInput = document.getElementById("search-input");

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase();

    const products = document.querySelectorAll(".charm-card, .collection-card");

    products.forEach(product => {
        const productName = product.textContent.toLowerCase();

        product.style.display = productName.includes(searchValue)
            ? ""
            : "none";
    });
}

// 4. Custom Jewellery Selection
function customizeJewellery() {
    const charm = document.getElementById("charm-select");
    const chain = document.getElementById("chain-select");
    const result = document.getElementById("custom-result");

    if (!charm || !chain || !result) return;

    result.textContent =
        "Your design: " + charm.value + " with " + chain.value + " chain.";
}

// 5. Contact Form
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for contacting MAHEEN Jewellery!");

        contactForm.reset();
    });
}

// 6. Newsletter
const newsletterForm = document.querySelector(".newsletter form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for subscribing to MAHEEN!");

        newsletterForm.reset();
    });
}

// 7. Welcome Message
console.log("Welcome to MAHEEN Jewellery!");

// SHARE YOUR THOUGHTS

const thoughtsForm = document.getElementById("thoughts-form");

if (thoughtsForm) {
    thoughtsForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("thought-name").value;
        const message = document.getElementById("thought-message").value;

        const review = document.createElement("div");
        review.style.background = "#ffffff";
        review.style.padding = "20px";
        review.style.margin = "15px auto";
        review.style.maxWidth = "550px";
        review.style.borderRadius = "12px";
        review.style.border = "1px solid #d6bd91";
        review.style.color = "#555";

        const customerName = document.createElement("h4");
        customerName.textContent = name;

        const customerMessage = document.createElement("p");
        customerMessage.textContent = message;

        review.appendChild(customerName);
        review.appendChild(customerMessage);

        document.getElementById("customer-thoughts").appendChild(review);

        thoughtsForm.reset();
        alert("Thank you for sharing your thoughts! 💛");
    });
}

