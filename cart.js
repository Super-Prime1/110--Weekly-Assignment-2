inCart = [];
function addToCart(event) {
    const button = event.target; // Get the button that was clicked
    const shopItem = button.closest(".shop-item"); // Find the closest parent with class "shop-item"

    const itemNameElement = shopItem.querySelector(".shop-item-title"); // Getting the element with class "shop-item-title"
    const itemPriceElement = shopItem.querySelector(".shop-item-price");
    const itemImageElement = shopItem.querySelector(".shop-item-image"); // Getting the element with class "shop-item-image"


    const itemPrice = itemPriceElement.textContent.trim(); // Get the text content of the price element and triming
    const itemName = itemNameElement.textContent.trim();
    inCart.push(itemName);
    const itemImage = itemImageElement.src;


    const cartRows = document.getElementsByClassName("cart-row");
    
    console.log(inCart);
        for (let i = 0; i < cartRows.length; i++) {
            if(inCart[i] === itemName){
                console.log(`Item "${itemName}" is already in the cart.`);
            }
        }
         

    console.log(`Item added to cart: ${itemName} - ${itemPrice}`);

    const cartContainer = document.getElementsByClassName("cart-items")[0]; //Setting cart container to cart-items

    const cartRow = document.createElement("div"); //Creating a div for the cart row
    cartRow.classList.add("cart-row"); //Adding class cart-row to the div

    cartRow.innerHTML = `
        <div class="cart-item cart-column">
            <img class="cart-item-image" src="${itemImage}" width="100" height="100">
            <span class="cart-item-title">${itemName}</span>
        </div>
        <span class="cart-price cart-column">${itemPrice}</span>
        <div class="cart-quantity cart-column">
            <input class="cart-quantity-input" type="number" oninput="updateValue(event)" value="1">
            <button class="btn btn-danger" type="button" onclick="remove(event)">REMOVE</button>
        </div>`;
    cartContainer.appendChild(cartRow); //Adding the cart row to the cart container
    updateTotal();
}


function remove(event) {
    const button = event.target; 
    const cartRow = button.closest(".cart-row"); // removing the closest cart-row of the clicked button

    cartRow.remove(); // Remove the cart item from the DOM
    updateTotal(); // Update the displayed total
}


function updateTotal() {
    const cartRows = document.getElementsByClassName("cart-row"); 
    let total = 0;

    for (let i = 0; i < cartRows.length; i++) { // Loop through each cart row
        const row = cartRows[i];
        const priceElement = row.querySelector(".cart-price"); // Get the price element
        const quantityElement = row.querySelector(".cart-quantity-input"); 

        if (!priceElement || !quantityElement) continue; // Skip if either is missing

        const price = parseFloat(priceElement.textContent.replace("$", "")); // Convert price text to number
        const quantity = parseInt(quantityElement.value);

        total += price * quantity; // Adds to total
    }

    document.getElementsByClassName("cart-total-price")[0].innerText = `$${total.toFixed(2)}`; // Update the total display
}


function updateValue(event) {
    const input = event.target;
    const cartRow = input.closest(".cart-row");

    const quantity = parseInt(input.value); // Get the new quantity
    updateTotal(); // Recalculate full cart total
}

