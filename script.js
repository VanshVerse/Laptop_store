// Laptop product data
const products = [
    {
        id: 1,
        name: "HP Pavilion",
        brand: "HP",
        category: "Student",
        price: 55000,
        processor: "Intel Core i5",
        ram: "8GB",
        storage: "512GB SSD",
        image: "images/laptop1.jpg"
    },
    {
        id: 2,
        name: "Dell Inspiron",
        brand: "Dell",
        category: "Business",
        price: 60000,
        processor: "Intel Core i5",
        ram: "16GB",
        storage: "512GB SSD",
        image: "images/laptop2.avif"
    },
    {
        id: 3,
        name: "Lenovo IdeaPad",
        brand: "Lenovo",
        category: "Student",
        price: 45000,
        processor: "AMD Ryzen 5",
        ram: "8GB",
        storage: "512GB SSD",
        image: "images/laptop3.webp"
    },
    {
        id: 4,
        name: "ASUS TUF Gaming",
        brand: "ASUS",
        category: "Gaming",
        price: 75000,
        processor: "Intel Core i7",
        ram: "16GB",
        storage: "1TB SSD",
        image: "images/laptop4.jpg"
    },
    {
        id: 5,
        name: "Acer Aspire",
        brand: "Acer",
        category: "Student",
        price: 40000,
        processor: "Intel Core i3",
        ram: "8GB",
        storage: "512GB SSD",
        image: "images/laptop5.jpg"
    }
];


// Get cart data from LocalStorage
function getCart() {
    return JSON.parse(localStorage.getItem("laptopCart")) || [];
}


// Save cart data in LocalStorage
function saveCart(cart) {
    localStorage.setItem("laptopCart", JSON.stringify(cart));
}


// Display a product card
function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>Brand: ${product.brand}</p>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price.toLocaleString("en-IN")}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>

            <label>
                <input
                    type="checkbox"
                    class="compare-checkbox"
                    value="${product.id}"
                >
                Compare
            </label>
        </div>
    `;
}


// Display featured products on home page
function showFeaturedProducts() {
    const container = document.getElementById("featuredProducts");

    if (!container) return;

    container.innerHTML = products.slice(0, 3)
        .map(createProductCard)
        .join("");
}


// Display all products
function showProducts(list = products) {
    const container = document.getElementById("productsList");
    const count = document.getElementById("productCount");

    if (!container) return;

    count.textContent = `Showing ${list.length} products`;

    if (list.length === 0) {
        container.innerHTML = "<p>No laptops found.</p>";
        return;
    }

    container.innerHTML = list.map(createProductCard).join("");
}


// Search and filter products
function applyFilters() {
    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const categoryValue = document
        .getElementById("categoryFilter")
        .value;

    const maxPrice = document
        .getElementById("priceFilter")
        .value;

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.brand.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            product.category === categoryValue;

        const matchesPrice =
            maxPrice === "" ||
            product.price <= Number(maxPrice);

        return matchesSearch && matchesCategory && matchesPrice;
    });

    showProducts(filteredProducts);
}


// Reset all filters
function resetFilters() {
    document.getElementById("searchInput").value = "";
    document.getElementById("categoryFilter").value = "All";
    document.getElementById("priceFilter").value = "";

    showProducts(products);
}


// Add product to cart
function addToCart(productId) {
    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart(cart);

    alert("Laptop added to cart successfully!");
}


// Compare selected products
function compareProducts() {
    const selected = Array.from(
        document.querySelectorAll(".compare-checkbox:checked")
    );

    const result = document.getElementById("comparisonResult");

    if (selected.length !== 2) {
        result.innerHTML = "<p>Please select exactly two laptops.</p>";
        return;
    }

    const selectedIds = selected.map(item => Number(item.value));

    const selectedProducts = products.filter(
        product => selectedIds.includes(product.id)
    );

    result.innerHTML = `
        <table>
            <tr>
                <th>Details</th>
                <th>${selectedProducts[0].name}</th>
                <th>${selectedProducts[1].name}</th>
            </tr>

            <tr>
                <td>Brand</td>
                <td>${selectedProducts[0].brand}</td>
                <td>${selectedProducts[1].brand}</td>
            </tr>

            <tr>
                <td>Category</td>
                <td>${selectedProducts[0].category}</td>
                <td>${selectedProducts[1].category}</td>
            </tr>

            <tr>
                <td>Processor</td>
                <td>${selectedProducts[0].processor}</td>
                <td>${selectedProducts[1].processor}</td>
            </tr>

            <tr>
                <td>RAM</td>
                <td>${selectedProducts[0].ram}</td>
                <td>${selectedProducts[1].ram}</td>
            </tr>

            <tr>
                <td>Storage</td>
                <td>${selectedProducts[0].storage}</td>
                <td>${selectedProducts[1].storage}</td>
            </tr>

            <tr>
                <td>Price</td>
                <td>₹${selectedProducts[0].price.toLocaleString("en-IN")}</td>
                <td>₹${selectedProducts[1].price.toLocaleString("en-IN")}</td>
            </tr>
        </table>
    `;
}


// Display cart items
function showCart() {
    const container = document.getElementById("cartItems");
    const totalElement = document.getElementById("cartTotal");

    if (!container || !totalElement) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
        totalElement.textContent = "Total: ₹0";
        return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
        const product = products.find(
            p => p.id === item.id
        );

        if (!product) return "";

        const itemTotal = product.price * item.quantity;
        total += itemTotal;

        return `
            <div class="cart-item">
                <div>
                    <h3>${product.name}</h3>
                    <p>Price: ₹${product.price.toLocaleString("en-IN")}</p>
                    <p>Subtotal: ₹${itemTotal.toLocaleString("en-IN")}</p>
                </div>

                <div>
                    <label>Quantity:</label>
                    <input
                        type="number"
                        min="1"
                        value="${item.quantity}"
                        onchange="updateQuantity(${item.id}, this.value)"
                    >

                    <button onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    }).join("");

    totalElement.textContent =
        `Total: ₹${total.toLocaleString("en-IN")}`;
}


// Update product quantity
function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(p => p.id === productId);

    if (!item) return;

    const newQuantity = Number(quantity);

    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
        alert("Please enter a valid quantity.");
        showCart();
        return;
    }

    item.quantity = newQuantity;

    saveCart(cart);
    showCart();
}


// Remove product from cart
function removeFromCart(productId) {
    let cart = getCart();

    cart = cart.filter(item => item.id !== productId);

    saveCart(cart);
    showCart();
}


// Place demo order
function placeOrder(event) {
    event.preventDefault();

    const cart = getCart();
    const message = document.getElementById("orderMessage");

    if (cart.length === 0) {
        message.textContent = "Your cart is empty. Add a laptop first.";
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const address = document.getElementById("customerAddress").value.trim();

    if (!name || !email || !address) {
        message.textContent = "Please fill in all the details.";
        return;
    }

    message.textContent =
        `Thank you, ${name}! Your demo order has been placed successfully.`;

    saveCart([]);
    showCart();

    document.getElementById("orderForm").reset();
}


// Run the required functions when the page loads
document.addEventListener("DOMContentLoaded", function () {
    showFeaturedProducts();
    showProducts();
    showCart();

    const orderForm = document.getElementById("orderForm");

    if (orderForm) {
        orderForm.addEventListener("submit", placeOrder);
    }
});