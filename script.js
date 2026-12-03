/*
  Budget filter for New Bbosa Restaurant Menu page
  ------------------------------------------------
  Purpose: Help students and customers quickly see
  which meals they can afford with the money they have.
  
  How it works:
  1. User types a budget in UGX
  2. Click "Show my meals"
  3. Meals that cost less than or equal to the budget
     are highlighted green and shown
  4. Meals that are too expensive are hidden
  5. A short message tells the user how many meals fit
*/

// Get the important elements from the page
const budgetInput = document.getElementById("budget");
const findButton = document.getElementById("find");
const result = document.getElementById("result");
const mealRows = document.querySelectorAll("#meals tr");

// Main function that runs when the button is clicked
function showMeals() {
  // Convert the typed budget into a number
  const budget = Number(budgetInput.value);
  let count = 0;   // counts how many meals fit the budget

  // Look at every meal row in the table
  mealRows.forEach(function (row) {
    // Get the price text, remove the comma, turn it into a number
    const priceText = row.cells[1].textContent;
    const price = Number(priceText.replace(",", ""));

    // Decision: does this meal fit the budget?
    if (price <= budget) {
      // Yes – highlight it and make sure it is visible
      row.className = "affordable";
      row.style.display = "";          // show the row
      count = count + 1;
    } else {
      // No – hide the expensive meal
      row.className = "too-costly";
      row.style.display = "none";      // hide the row
    }
  });

  // Give the user clear feedback
  if (budget <= 0 || isNaN(budget)) {
    // User has not entered a valid budget yet
    result.textContent = "Please enter your budget in UGX.";
    // Reset all rows so the full menu is visible again
    mealRows.forEach(function (row) {
      row.className = "";
      row.style.display = "";
    });
  } else if (count === 0) {
    result.textContent = "Sorry, no meal fits that budget. Try a higher amount.";
  } else {
    result.textContent = "Meals within your budget: " + count;
  }
}

// When the user clicks the button, run the function
findButton.addEventListener("click", showMeals);

// Optional: also run the filter when the user presses Enter
budgetInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    showMeals();
  }
});
