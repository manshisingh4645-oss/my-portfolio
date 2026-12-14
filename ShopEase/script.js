const products = [
    {
        id: 1,
        name: "Men's Casual Jacket",
        category: "Men",
        price: 2499,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    },
    {
        id: 2,
        name: "Ladies Fashion Outfit",
        category: "Ladies",
        price: 1899,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
    },
    {
        id: 3,
        name: "Kids Fashion Wear",
        category: "Kids",
        price: 999,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
    },
    {
        id: 4,
        name: "Premium Handbag",
        category: "Ladies",
        price: 2999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 5,
        name: "Classic Luxury Watch",
        category: "Men",
        price: 3999,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
    },
    {
        id: 6,
        name: "Designer Bag",
        category: "Preloved",
        price: 1599,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 7,
        name: "Women's Summer Dress",
        category: "Ladies",
        price: 1799,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
    },
    {
        id: 8,
        name: "Men's Sneakers",
        category: "Men",
        price: 2199,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
];

let cart = [];
let selectedCategory = "All";

const productGrid = document.getElementById("productGrid");
const search = document.getElementById("search");

function renderProducts() {
    const searchText = search.value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const searchMatch =
            product.name.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = "<p>No products found.</p>";
        return;
    }

    filteredProducts.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">
                    <small>${product.category}</small>

                    <h3>${product.name}</h3>

                    <div class="price">
                        ₹${product.price.toLocaleString("en-IN")}
                    </div>

                    <button class="add-cart"
                    onclick="addToCart(${product.id})">
                        Add to Cart +
                    </button>
                </div>
            </div>
        `;
    });
}

// FILTER PRODUCTS

function filterProducts(category) {
    selectedCategory = category;

    document.querySelectorAll(".product-filters button")
        .forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === category
            );
        });

    renderProducts();
}

document.querySelectorAll(".product-filters button")
    .forEach(button => {
        button.addEventListener("click", () => {
            filterProducts(button.dataset.category);
        });
    });

// CATEGORY NAVIGATION

document.querySelectorAll("[data-filter]").forEach(link => {
    link.addEventListener("click", () => {
        selectedCategory = link.dataset.filter;
        filterProducts(selectedCategory);
    });
});

// SEARCH PRODUCTS

search.addEventListener("input", renderProducts);

// ADD TO CART

function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        const product = products.find(item => item.id === id);

        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}
// UPDATE CART

function updateCart() {
    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const total = document.getElementById("total");

    cartCount.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price.toLocaleString("en-IN")}</p>
                    <p>Quantity: ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    total.textContent = totalPrice.toLocaleString("en-IN");
}

// CHANGE QUANTITY

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// REMOVE PRODUCT

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// OPEN CART

const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

document.getElementById("cartBtn").addEventListener("click", () => {
    cartPanel.classList.add("open");
    overlay.classList.add("open");
});

function closeCart() {
    cartPanel.classList.remove("open");
    overlay.classList.remove("open");
}

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// DEMO CHECKOUT

document.getElementById("checkout").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for shopping with ShopEase! This is a demo checkout.");
    }
});

// INITIAL DISPLAY

renderProducts();
updateCart();
