// ------------------ PRODUCT LIST ------------------
const products = [
    { id: 1, name: "iPhone 14", price: 900, img: "products/iphone14.jpg" },
    { id: 2, name: "Samsung S23", price: 850, img: "products/s23.jpg" },
    { id: 3, name: "Tecno Phantom X", price: 500, img: "products/phantomx.jpg" },
    { id: 4, name: "Infinix Hot 40", price: 300, img: "products/hot40.jpg" },

    { id: 5, name: "MacBook Air M1", price: 1100, img: "m1.jpg" },
    { id: 6, name: "Dell Inspiron", price: 700, img: "products/dell.jpg" },
    { id: 7, name: "HP Pavilion", price: 650, img: "products/hp.jpg" },
    { id: 8, name: "Lenovo ThinkPad", price: 900, img: "products/thinkpad.jpg" },

    { id: 9, name: "Men Shirt Blue", price: 25, img: "products/shirt1.jpg" },
    { id: 10, name: "Men Shirt Black", price: 30, img: "products/shirt2.jpg" },
    { id: 11, name: "Women T-shirt", price: 20, img: "products/shirt3.jpg" },
    { id: 12, name: "Men Polo", price: 22, img: "products/shirt4.jpg" },

    { id: 13, name: "Men Trouser Black", price: 40, img: "products/trouser1.jpg" },
    { id: 14, name: "Jeans Trouser", price: 35, img: "products/trouser2.jpg" },
    { id: 15, name: "Cargo Pants", price: 50, img: "products/trouser3.jpg" },
    { id: 16, name: "Joggers", price: 28, img: "products/trouser4.jpg" },

    { id: 17, name: "AirPods Pro", price: 180, img: "products/airpods.jpg" },
    { id: 18, name: "Samsung Buds", price: 130, img: "products/buds.jpg" },
    { id: 19, name: "Oraimo FreePods", price: 50, img: "products/freepods.jpg" },
    { id: 20, name: "Lenovo Earbuds", price: 35, img: "products/lenovo.jpg" },
];

// Duplicate to reach 50 items
for (let i = 21; i <= 50; i++) {
    products.push({
        id: i,
        name: "Product " + i,
        price: Math.floor(Math.random() * 100) + 10,
        img: "products/random.jpg"
    });
}



// ------------------ CART SYSTEM ------------------

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const exists = cart.find(p => p.id === id);

    if (exists) {
        exists.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    alert(product.name + " added to cart!");
}

// Remove product completely
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    loadCart();
}

// Increase quantity
function increaseQty(id) {
    const item = cart.find(i => i.id === id);
    item.quantity++;
    saveCart();
    loadCart();
}

// Decrease quantity
function decreaseQty(id) {
    const item = cart.find(i => i.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        removeItem(id);
        return;
    }

    saveCart();
    loadCart();
}



// ------------------ DISPLAY PRODUCTS ------------------

function loadProducts() {
    const list = document.getElementById("productList");
    if (!list) return;

    list.innerHTML = "";

    products.forEach(p => {
        list.innerHTML += `
        <div class="product">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>

            <button onclick="addToCart(${p.id})" class="btn">Add to Cart</button>
        </div>`;
    });
}



// ------------------ DISPLAY CART ------------------

function loadCart() {
    const cartDiv = document.getElementById("cartItems");
    if (!cartDiv) return;

    if (cart.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <h3>${item.name}</h3>
            <p>Price: $${item.price}</p>

            <div class="qty-controls">
                <button onclick="decreaseQty(${item.id})">-</button>
                <span>${item.quantity}</span>
                <button onclick="increaseQty(${item.id})">+</button>
            </div>

            <p>Total: $${item.price * item.quantity}</p>

            <button class="remove-btn" onclick="removeItem(${item.id})">
                Remove
            </button>

            <hr>
        </div>
    `).join("");
}



// Load products & cart on page load
window.onload = () => {
    loadProducts();
    loadCart();
};



// ------------------ PAYMENT SUCCESS POPUP ------------------

function processPayment() {

    // Create overlay background
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0, 0, 0, 0.6)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = "99999";
    overlay.style.animation = "fadeIn 0.3s";

    // Create success box
    const box = document.createElement("div");
    box.style.background = "#fff";
    box.style.padding = "35px";
    box.style.borderRadius = "15px";
    box.style.textAlign = "center";
    box.style.width = "85%";
    box.style.maxWidth = "350px";
    box.style.animation = "popIn 0.3s";

    // Checkmark + message
    box.innerHTML = `
        <div style="font-size:65px; color:#28a745;">✔</div>
        <h2 style="margin-top:10px; color:#222;">Payment Successful</h2>
        <p style="color:#555;">Thank you for shopping with Tread-Nard Store.</p>
    `;

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    // Clear cart
    cart = [];
    saveCart();

    // Redirect after 2 seconds
    setTimeout(() => {
        window.location.href = "success.html";
    }, 2000);
}



// Inject animation styles
const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
@keyframes popIn {
    from { transform: scale(0.7); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}
`;
document.head.appendChild(style);















document.getElementById("payBtn").addEventListener("click", processPayment);

function processPayment() {
    // Create overlay
    const overlay = document.createElement("div");
    overlay.className = "payment-success-overlay";

    // Create success box
    const box = document.createElement("div");
    box.className = "payment-success-box";

    box.innerHTML = `
        <img src="https://cdn-icons-png.flaticon.com/512/845/845646.png" alt="Success Icon">
        <h2>Payment Successful!</h2>
        <p>Thank you for shopping with Tread-Nard Store.</p>
    `;

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    // Clear cart from localStorage
    localStorage.setItem("cart", JSON.stringify([]));

    // Redirect after 2 seconds (optional)
    setTimeout(() => {
        window.location.href = "success.html";
    }, 2000);
}
