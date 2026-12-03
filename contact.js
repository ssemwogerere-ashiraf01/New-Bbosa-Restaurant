/*
  WhatsApp Order Preparer – New Bbosa Restaurant
  ----------------------------------------------
  This script helps a customer prepare an order message
  that can be sent directly on WhatsApp.

  Steps the user takes:
  1. Choose a meal from the dropdown
  2. Type how many plates they want
  3. Click "Prepare my order"
  4. A ready message appears with the total price
  5. Click the WhatsApp link to open the chat with the message already filled in
*/

// Get the form elements
const mealList = document.getElementById("meal");
const platesInput = document.getElementById("plates");
const orderButton = document.getElementById("order");
const summary = document.getElementById("summary");
const sendLink = document.getElementById("send-order");

// Main function – builds the order message
function prepareOrder() {
  // Get the selected meal name and its price
  const meal = mealList.options[mealList.selectedIndex].text;
  const price = Number(mealList.value);          // price is stored in the option value
  const plates = Number(platesInput.value);

  // Check that the number of plates is a whole number of 1 or more
  if (plates >= 1 && Number.isInteger(plates)) {
    // Calculate total cost
    const total = price * plates;

    // Create a friendly message
    const text = "Hello, I would like to order " + plates + " x " + meal +
                 ". Total: UGX " + total.toLocaleString("en-US");

    // Show the message on the page
    summary.textContent = text;

    // Create a WhatsApp link that already contains the message
    sendLink.href = "https://wa.me/256749590177?text=" + encodeURIComponent(text);
    sendLink.hidden = false;   // make the "Send order" button visible
  } else {
    // Invalid number of plates
    summary.textContent = "Please enter a whole number of plates (1 or more).";
    sendLink.hidden = true;
  }
}

// Clear the previous result when the user changes meal or quantity
function clearOrder() {
  summary.textContent = "";
  sendLink.hidden = true;
}

// Event listeners
orderButton.addEventListener("click", prepareOrder);
mealList.addEventListener("change", clearOrder);
platesInput.addEventListener("input", clearOrder);
