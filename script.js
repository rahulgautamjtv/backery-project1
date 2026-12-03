
const products = [
    {
        id: 1,
        name: "Chocolate Cake",
        price: 599,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 2,
        name: "Strawberry Cake",
        price: 799,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500"
    },
    {
        id: 3,
        name: "Vanilla Cupcake",
        price: 199,
        image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    },
    {
        id: 4,
        name: "Black Forest Cake",
        price: 899,
        image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500"
    }
];

let cart = [];

const productContainer = document.getElementById("products");

function displayProducts() {
    productContainer.innerHTML = products.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add To Cart +
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(product => product.id === id);

        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty! 🍰</p>";
    }

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}

function changeQuantity(id, change) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello! I want to order:\n\n";

    cart.forEach(item => {
        message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    message += `\nTotal: ₹${total}`;

    const email = "hello@sweetcrumbs.example";

    window.location.href =
        `mailto:${email}?subject=Bakery Order&body=${encodeURIComponent(message)}`;
}

displayProducts();
updateCart();
