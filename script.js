
// MAHEEN JEWELLERY WEBSITE

// 1. Shopping Cart
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();

    alert(name + " added to your cart!");
}

function updateCart() {
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.textContent = cart.length;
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

