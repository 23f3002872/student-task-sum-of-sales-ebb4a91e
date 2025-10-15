document.addEventListener("DOMContentLoaded", () => {
    // Set the document title
    document.title = 'Sales Summary';

    // Add event listener to the button
    document.getElementById('load-data').addEventListener('click', fetchData);
});

// Function to fetch CSV data
async function fetchData() {
    try {
        const response = await fetch('data.csv'); // Replace with the actual path to your CSV file
        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.text();
        const totalSales = calculateTotalSales(data);
        displayTotalSales(totalSales);
    } catch (error) {
        handleError(error);
    }
}

// Function to calculate total sales from CSV data
function calculateTotalSales(data) {
    const rows = data.split('\n').slice(1); // Skip header row
    let total = 0;

    rows.forEach(row => {
        const columns = row.split(',');
        const sales = parseFloat(columns[1]); // Assuming sales are in the second column
        if (!isNaN(sales)) {
            total += sales;
        }
    });

    return total;
}

// Function to display total sales
function displayTotalSales(total) {
    const totalSalesElement = document.getElementById('total-sales');
    totalSalesElement.textContent = total.toFixed(2); // Format to 2 decimal places

    // Validation checks
    validateResults(total);
}

// Function to handle errors
function handleError(error) {
    const errorMessageElement = document.getElementById('error-message');
    errorMessageElement.textContent = error.message;
    errorMessageElement.classList.remove('d-none');
}

// Function to validate results
function validateResults(total) {
    const EXPECTED_RESULT = 1000; // Replace with the expected result for validation
    if (Math.abs(total - EXPECTED_RESULT) < 0.01) {
        console.log('Validation passed: Total sales is as expected.');
    } else {
        console.error('Validation failed: Total sales does not match expected result.');
    }
}

### Explanation:
1. **HTML Structure**: The HTML file includes Bootstrap 5 for styling and has a button to load the sales data. It also has a section to display the total sales and an error message area.
2. **CSS Styles**: Basic styles are applied to enhance the visual appeal of the application.
3. **JavaScript Functionality**:
   - The script sets the document title to "Sales Summary".
   - It fetches the CSV data when the button is clicked, calculates the total sales, and displays it.
   - Error handling is implemented to show an error message if the fetch fails.
   - Validation checks are included to ensure the total sales match an expected result.
4. **Accessibility**: The application uses semantic HTML and ARIA roles for better accessibility.

### Note:
- Replace `'data.csv'` in the `fetchData` function with the actual path to your CSV file.
- Adjust the `EXPECTED_RESULT` variable in the `validateResults` function to match your expected total sales for validation.