
/// =====================================
// 1. دسترسی به عناصر HTML
// =====================================

var message = document.getElementById("message");

var buyButton = document.getElementById("buy");
var stockElement = document.getElementById("stock");

var quantityText = document.getElementById("quantity");

var increaseButton = document.getElementById("increse");
var decreaseButton = document.getElementById("decrese");

var productsContainer = document.getElementById("products");


// =====================================
// 2. متغیرهای هدفون
// =====================================

var stockCount = 4;
var quantityCount = 0;

decreaseButton.disabled = true;


// =====================================
// 3. اطلاعات محصولات
// =====================================

var productList = [
    {
        name: "هدفون بی‌سیم",
        image: "12.jpg",
        price: 2500000,
        description: "هدفون با کیفیت، رنگ مشکی، دارای صدای شفاف",
        stock: 4
    },
    {
        name: "ماوس",
        image: "14.jpg",
        price: 500000,
        description: "ماوس با کیفیت",
        stock: 6
    },
    {
        name: "کیبورد",
        image: "13.jpg",
        price: 1000000,
        description: "کیبورد پر سرعت",
        stock: 5
    },
    {
        name: "مانیتور",
        image: "Untitled.jpg",
        price: 1500000,
        description: "مانیتور 15 اینچ",
        stock: 5
    }
];


// =====================================
// 4. نمایش پیام خرید
// =====================================

function showMessage(text) {

    message.innerText = text;
    message.style.display = "block";

    setTimeout(function () {
        message.style.display = "none";
    }, 3000);

}


// =====================================
// 5. خرید هدفون
// =====================================

buyButton.addEventListener("click", function () {

    if (stockCount <= 0) {

        alert("محصول موجود نیست");

    }

    else if (quantityCount <= 0) {

        alert("لطفاً تعداد محصول را انتخاب کنید");

    }

    else {

        stockCount -= quantityCount;

        stockElement.innerText = "موجودی: " + stockCount;

        showMessage("خرید هدفون ثبت شد");

        quantityCount = 0;
        quantityText.innerText = 0;

        decreaseButton.disabled = true;

        if (stockCount == 0) {

            buyButton.innerText = "ناموجود";
            buyButton.disabled = true;
            increaseButton.disabled = true;

        }
        else {

            increaseButton.disabled = false;

        }

    }

});


// =====================================
// 6. افزایش تعداد هدفون
// =====================================

increaseButton.addEventListener("click", function () {

    if (quantityCount < stockCount) {

        quantityCount += 1;
        quantityText.innerText = quantityCount;

        decreaseButton.disabled = false;

    }

    if (quantityCount == stockCount) {

        increaseButton.disabled = true;

    }

});


// =====================================
// 7. کاهش تعداد هدفون
// =====================================

decreaseButton.addEventListener("click", function () {

    if (quantityCount > 0) {

        quantityCount -= 1;
        quantityText.innerText = quantityCount;

        increaseButton.disabled = false;

    }

    if (quantityCount == 0) {

        decreaseButton.disabled = true;

    }

});


// =====================================
// 8. ساخت کارت محصولات
// =====================================

var cardsHTML = "";

for (var i = 1; i < productList.length; i++) {

    var product = productList[i];

    cardsHTML += `
        <div class="product generated-product">

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <h1>${product.name}</h1>
            </div>

            <p class="price">
                قیمت محصول: ${product.price} تومان
            </p>

            <p class="description">
                توضیحات: ${product.description}
            </p>

         <p class="stock-text">
    موجودی:
    <span class="stock-count">${product.stock}</span>
</p>

            <div class="quantity">
                <button class="decrese">-</button>
                <span class="quantity-count">0</span>
                <button class="increse">+</button>
            </div>

            <button class="buy-product">خرید محصول</button>

        </div>
    `;

}


// =====================================
// 9. نمایش کارت‌ها
// =====================================

productsContainer.insertAdjacentHTML("beforeend", cardsHTML);


// =====================================
// 10. پیدا کردن کارت‌های محصولات
// =====================================

var generatedProducts = document.querySelectorAll(".generated-product");


// =====================================
// 11. تنظیم عملکرد هر کارت
// =====================================

function setupProductCard(currentCard) {

    var cardIncreaseButton = currentCard.querySelector(".increse");

    var cardDecreaseButton = currentCard.querySelector(".decrese");

    var cardQuantityText = currentCard.querySelector(".quantity-count");

    var cardStockText = currentCard.querySelector(".stock-count");

    var cardBuyButton = currentCard.querySelector(".buy-product");


    var cardStockCount = Number(cardStockText.innerText);

    var cardQuantityCount = 0;


    cardDecreaseButton.disabled = true;


    // افزایش تعداد

    cardIncreaseButton.addEventListener("click", function () {

        if (cardQuantityCount < cardStockCount) {

            cardQuantityCount += 1;

            cardQuantityText.innerText = cardQuantityCount;

            cardDecreaseButton.disabled = false;

        }

        if (cardQuantityCount == cardStockCount) {

            cardIncreaseButton.disabled = true;

        }

    });


    // کاهش تعداد

    cardDecreaseButton.addEventListener("click", function () {

        if (cardQuantityCount > 0) {

            cardQuantityCount -= 1;

            cardQuantityText.innerText = cardQuantityCount;

            cardIncreaseButton.disabled = false;

        }

        if (cardQuantityCount == 0) {

            cardDecreaseButton.disabled = true;

        }

    });


    // خرید محصول

    cardBuyButton.addEventListener("click", function () {

        if (cardStockCount <= 0) {

            alert("محصول موجود نیست");

        }

        else if (cardQuantityCount <= 0) {

            alert("لطفاً تعداد محصول را انتخاب کنید");

        }

        else {

            cardStockCount -= cardQuantityCount;

            cardStockText.innerText = cardStockCount;

            showMessage("خرید " + currentCard.querySelector("h1").innerText + " ثبت شد");

            cardQuantityCount = 0;

            cardQuantityText.innerText = 0;

            cardDecreaseButton.disabled = true;

            if (cardStockCount == 0) {

                cardBuyButton.innerText = "ناموجود";
                cardBuyButton.disabled = true;
                cardIncreaseButton.disabled = true;

            }
            else {

                cardIncreaseButton.disabled = false;

            }

        }

    });

}


// =====================================
// 12. فعال کردن تمام کارت‌ها
// =====================================

for (var i = 0; i < generatedProducts.length; i++) {

    setupProductCard(generatedProducts[i]);

}
