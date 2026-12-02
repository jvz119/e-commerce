$(document).ready(function () {
    let cart = [];

    if ($("#cart-drawer").length === 0) {
        $("body").append(`
            <div id="cart-drawer">
                <div class="cart-header">
                    <h3>Your Cart</h3>
                    <button id="close-cart">&times;</button>
                </div>
                <div id="cart-items"></div>
                <div class="cart-bottom">
                    <h4>Total: $<span id="cart-total">0.00</span></h4>
                    <button id="clear-cart">Clear Cart</button>
                </div>
            </div>
        `);
    }

    if ($("#cart-count").length === 0) {
        $(".cart-icon, #cart-icon").append(
            '<span id="cart-count">0</span>'
        );
    }

    if ($("#cart-items").length === 0) {
        $("#cart-drawer").append('<div id="cart-items"></div>');
    }

    if ($("#cart-total").length === 0) {
        $("#cart-drawer").append(
            '<div class="cart-bottom"><h4>Total: $<span id="cart-total">0.00</span></h4><button id="clear-cart">Clear Cart</button></div>'
        );
    }

    function getProduct(button) {
        let product = button.closest(".perf");
        let name = "";
        let price = 0;
        let image = "";
        let quantity = 1;

        if (product.length) {
            name = product.attr("data-name") || product.find("h1, h2, h3, h4, h5").first().text().trim();
            price = parseFloat(product.attr("data-price")) || 0;
            image = product.attr("data-image") || product.find("img").first().attr("src") || "";
        } else {
            let details = $(".jas").first();

            name = details.find("h1, h2, h3").first().text().trim();
            price = parseFloat(details.attr("data-price")) || 0;
            image = details.find("img").first().attr("src") || "";

            if (!name) {
                name = $("h1").first().text().trim();
            }

            if (!image) {
                image = $("img").first().attr("src") || "";
            }

            let quantityText = $(".butt").find("span, p, div").filter(function () {
                return $(this).text().trim() === "1";
            }).first().text();

            if (quantityText) {
                quantity = parseInt(quantityText) || 1;
            }

            if (price === 0) {
                let priceText = details.find(".price").first().text() || $(".price").first().text();
                price = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
            }
        }

        return {
            name: name,
            price: price,
            image: image,
            quantity: quantity
        };
    }

    function updateCart() {
        let totalItems = 0;
        let totalPrice = 0;

        $("#cart-items").empty();

        if (cart.length === 0) {
            $("#cart-items").html("<p>Your cart is empty.</p>");
        }

        cart.forEach(function (item, index) {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;

            $("#cart-items").append(`
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                        <button class="decrease-quantity" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-quantity" data-index="${index}">+</button>
                        <button class="remove-item" data-index="${index}">Remove</button>
                    </div>
                </div>
            `);
        });

        $("#cart-count").text(totalItems);
        $("#cart-total").text(totalPrice.toFixed(2));
    }

    function openCart() {
        $("#cart-drawer").addClass("open");
    }

    function closeCart() {
        $("#cart-drawer").removeClass("open");
    }

    $(document).on("click", "#cart-icon, .cart-icon, .fa-cart-shopping", function (event) {
        event.preventDefault();
        openCart();
    });

    $(document).on("click", "#close-cart", function () {
        closeCart();
    });

    $(document).on("click", ".add-cart-btn", function (event) {
        event.preventDefault();

        let product = getProduct($(this));

        if (!product.name) {
            alert("Product name could not be found.");
            return;
        }

        let existingItem = cart.find(function (item) {
            return item.name === product.name;
        });

        if (existingItem) {
            existingItem.quantity += product.quantity;
        } else {
            cart.push({
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: product.quantity
            });
        }

        updateCart();

        let button = $(this);
        let originalText = button.text();

        button.text("Added!");

        setTimeout(function () {
            button.text(originalText);
        }, 1000);
    });

    $(document).on("click", ".increase-quantity", function () {
        let index = $(this).data("index");
        cart[index].quantity++;
        updateCart();
    });

    $(document).on("click", ".decrease-quantity", function () {
        let index = $(this).data("index");

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        updateCart();
    });

    $(document).on("click", ".remove-item", function () {
        let index = $(this).data("index");
        cart.splice(index, 1);
        updateCart();
    });

    $(document).on("click", "#clear-cart", function () {
        cart = [];
        updateCart();
    });

    $(document).on("click", ".favorite-btn", function (event) {
        event.preventDefault();
        event.stopPropagation();

        $(this).toggleClass("favorited");

        if ($(this).hasClass("favorited")) {
            $(this).css("color", "red");
        } else {
            $(this).css("color", "");
        }
    });

    $(".filter-checkbox").on("change", function () {
        filterCollection();
    });

    function filterCollection() {
        let selectedFamilies = [];

        $(".filter-checkbox:checked").each(function () {
            selectedFamilies.push($(this).val().toLowerCase());
        });

        $(".perfume").each(function () {
            let card = $(this);
            let text = card.text().toLowerCase();
            let matches = selectedFamilies.length === 0;

            selectedFamilies.forEach(function (family) {
                if (text.includes(family)) {
                    matches = true;
                }
            });

            card.toggle(matches);
        });
    }

    updateCart();
});
