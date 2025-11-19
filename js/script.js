/**
 * Function to calculate and update the total price displayed on the page.
 * It iterates through all remaining products, calculates their subtotal,
 * and updates the grand total display.
 */
function updateTotalPrice() {
    let grandTotal = 0;
    
    // Select all individual product cards within the list
    const productCards = document.querySelectorAll('.list-products > .card-body');
    
    productCards.forEach(cardContainer => {
        // 1. Get the unit price
        const priceElement = cardContainer.querySelector('.unit-price');
        // Extract numbers from the price text (e.g., converts '100 $' to 100)
        const unitPriceText = priceElement.textContent.replace(/[^\d.]/g, ''); 
        const unitPrice = parseFloat(unitPriceText);
        
        // 2. Get the current quantity
        const quantityElement = cardContainer.querySelector('.quantity');
        const quantity = parseInt(quantityElement.textContent);

        // 3. Calculate item total and add to grand total
        if (!isNaN(unitPrice) && !isNaN(quantity)) {
            grandTotal += unitPrice * quantity;
        }
    });

    // 4. Update the total price display element
    const totalDisplay = document.querySelector('.total');
    // Display the total formatted to two decimal places
    totalDisplay.textContent = grandTotal.toFixed(2) + ' $';
}


/**
 * Sets up all necessary DOM event listeners for a single product card.
 * @param {HTMLElement} cardContainer - The parent element of a single product card.
 */
function setupProductListeners(cardContainer) {
    // --- Quantity Controls ---
    const plusIcon = cardContainer.querySelector('.fa-plus-circle');
    const minusIcon = cardContainer.querySelector('.fa-minus-circle');
    const quantitySpan = cardContainer.querySelector('.quantity');

    // Listener for Plus Icon: Increment quantity and update total
    plusIcon.addEventListener('click', () => {
        let quantity = parseInt(quantitySpan.textContent);
        quantity += 1;
        quantitySpan.textContent = quantity;
        updateTotalPrice();
    });

    // Listener for Minus Icon: Decrement quantity (if > 0) and update total
    minusIcon.addEventListener('click', () => {
        let quantity = parseInt(quantitySpan.textContent);
        if (quantity > 0) {
            quantity -= 1;
            quantitySpan.textContent = quantity;
            updateTotalPrice();
        }
    });

    // --- Deletion Control ---
    const trashIcon = cardContainer.querySelector('.fa-trash-alt');

    // Listener for Trash Icon: Remove the product card and update total
    trashIcon.addEventListener('click', () => {
        cardContainer.remove();
        updateTotalPrice();
    });

    // --- Heart/Like Control ---
    const heartIcon = cardContainer.querySelector('.fa-heart');

    // Listener for Heart Icon: Toggle the 'liked' class and color
    heartIcon.addEventListener('click', (e) => {
        e.currentTarget.classList.toggle('liked'); 
        
        // Conditional style change (can also be purely handled in CSS)
        if (e.currentTarget.classList.contains('liked')) {
            e.currentTarget.style.color = '#de6b5c'; // Red-like color for 'liked'
        } else {
            e.currentTarget.style.color = 'black'; // Default color
        }
    });
}


/**
 * Main function to run when the document is fully loaded.
 */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Select all product card containers
    const productCards = document.querySelectorAll('.list-products > .card-body');
    
    // 2. Initialize listeners for every existing product card
    productCards.forEach(setupProductListeners);
    
    // 3. Calculate the initial total on page load
    updateTotalPrice();
});