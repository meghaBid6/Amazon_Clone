const CONVENIENCE_FEE = 99;

// Get bag items safely from localStorage
let bagItems = JSON.parse(localStorage.getItem('bagItems')) || [];
let bagItemObjects = [];

window.onload = onLoad;

function onLoad() {
    loadBagItemObjects();
    displayBagItems();
    displayBagSummary();
}

/* Convert item IDs to actual item objects */
function loadBagItemObjects() {
    if (typeof items === 'undefined') {
        console.error('Items array is not defined');
        return;
    }

    bagItemObjects = bagItems
        .map(itemId => items.find(item => Number(item.id) === Number(itemId)))
        .filter(item => item); // remove undefined
}

/* Display all bag items */
function displayBagItems() {
    const containerElement = document.querySelector('.bag-items-container');
    if (!containerElement) return;

    if (bagItemObjects.length === 0) {
        containerElement.innerHTML = '<h3>Your bag is empty</h3>';
        return;
    }

    let innerHTML = '';
    bagItemObjects.forEach(item => {
        innerHTML += generateItemHTML(item);
    });

    containerElement.innerHTML = innerHTML;
}

/* Display price summary */
function displayBagSummary() {
    const bagSummaryElement = document.querySelector('.bag-summary');
    if (!bagSummaryElement) return;

    let totalItem = bagItemObjects.length;
    let totalMRP = 0;
    let totalDiscount = 0;

    bagItemObjects.forEach(item => {
        totalMRP += item.original_price;
        totalDiscount += (item.original_price - item.current_price);
    });

    let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEE;

    bagSummaryElement.innerHTML = `
        <div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItem} Items)</div>

            <div class="price-item">
                <span>Total MRP</span>
                <span class="price-item-value">₹${totalMRP}</span>
            </div>

            <div class="price-item">
                <span>Discount on MRP</span>
                <span class="price-item-value priceDetail-base-discount">-₹${totalDiscount}</span>
            </div>

            <div class="price-item">
                <span>Convenience Fee</span>
                <span class="price-item-value">₹${CONVENIENCE_FEE}</span>
            </div>

            <div class="price-footer">
                <span>Total Amount</span>
                <span class="price-item-value">₹${finalPayment}</span>
            </div>
        </div>

        <button class="btn-place-order">PLACE ORDER</button>
    `;
}

/* Remove item from bag */
function removeFromBag(itemId) {
    bagItems = bagItems.filter(id => Number(id) !== Number(itemId));
    localStorage.setItem('bagItems', JSON.stringify(bagItems));

    loadBagItemObjects();
    displayBagItems();
    displayBagSummary();
}

/* Generate HTML for each bag item */
function generateItemHTML(item) {
    return `
        <div class="bag-item-container">
            <div class="item-left-part">
                <img class="bag-item-img" src="${item.image}" alt="product">
            </div>

            <div class="item-right-part">
                <div class="company-name">${item.company}</div>
                <div class="item-name">${item.item_name}</div>

                <div class="price">
                    <span class="current-price">Rs ${item.current_price}</span>
                    <span class="original-price">Rs ${item.original_price}</span>
                    <span class="discount">(${item.discount_percentage}% OFF)</span>
                </div>

                <div class="return-period">
                    <span class="return-period-days">${item.return_period} days</span> return available
                </div>

                <div class="delivery-details">
                    Delivery by
                    <span class="delivery-details-days">${item.delivery_date}</span>
                </div>
            </div>

            <div class="remove-from-cart" onclick="removeFromBag(${item.id})">×</div>
        </div>
    `;
}
