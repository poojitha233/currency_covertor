document.addEventListener('DOMContentLoaded', () => {
    const fromCurrencySelect = document.getElementById('from-currency');
    const toCurrencySelect = document.getElementById('to-currency');
    const amountInput = document.getElementById('amount');
    const convertButton = document.getElementById('convert-btn');
    const resultDiv = document.getElementById('result');

    const API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';

    // Fetch currency list and populate dropdowns
    const fetchCurrencies = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            const currencies = Object.keys(data.rates);
            currencies.forEach(currency => {
                const option1 = document.createElement('option');
                option1.value = currency;
                option1.textContent = currency;
                fromCurrencySelect.appendChild(option1);

                const option2 = document.createElement('option');
                option2.value = currency;
                option2.textContent = currency;
                toCurrencySelect.appendChild(option2);
            });
            // Set default selections
            fromCurrencySelect.value = 'USD';
            toCurrencySelect.value = 'EUR';
        } catch (error) {
            resultDiv.textContent = 'Error fetching currency data.';
            console.error('Error:', error);
        }
    };

    // Perform the currency conversion
    const convertCurrency = async () => {
        const amount = parseFloat(amountInput.value);
        if (isNaN(amount) || amount <= 0) {
            resultDiv.textContent = 'Please enter a valid amount.';
            return;
        }

        const fromCurrency = fromCurrencySelect.value;
        const toCurrency = toCurrencySelect.value;

        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            const rates = data.rates;

            if (fromCurrency === toCurrency) {
                resultDiv.textContent = `${amount} ${fromCurrency} = ${amount.toFixed(2)} ${toCurrency}`;
                return;
            }

            // Conversion logic:
            // 1. Convert the 'from' amount to the base currency (USD).
            // 2. Convert the base currency amount to the 'to' currency.
            const rateFrom = rates[fromCurrency];
            const rateTo = rates[toCurrency];

            if (!rateFrom || !rateTo) {
                resultDiv.textContent = 'Invalid currency selection.';
                return;
            }

            const convertedAmount = (amount / rateFrom) * rateTo;
            resultDiv.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
        } catch (error) {
            resultDiv.textContent = 'Error during conversion. Please try again later.';
            console.error('Error:', error);
        }
    };

    // Event listener for the convert button
    convertButton.addEventListener('click', convertCurrency);

    // Initial fetch of currencies when the page loads
    fetchCurrencies();
});