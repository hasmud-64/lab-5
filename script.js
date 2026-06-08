document.getElementById('fetchBtn').addEventListener('click', () => {
    const countryInput = document.getElementById('countryInput').value.trim();
    const card = document.getElementById('countryCard');
    const errorDiv = document.getElementById('errorMessage');

    card.style.display = 'none';
    errorDiv.textContent = '';

    if (!countryInput) {
        errorDiv.textContent = 'Please enter a country name.';
        return;
    }

    const url = `https://restcountries.com{encodeURIComponent(countryInput)}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Country not found');
            }
            return response.json();
        })
        .then(data => {
            const country = data[0];

            document.getElementById('commonName').textContent = country.name.common;
            document.getElementById('capital').textContent = country.capital ? country.capital[0] : 'N/A';
            document.getElementById('region').textContent = country.region;
            document.getElementById('population').textContent = country.population.toLocaleString();

            if (country.currencies) {
                const currencyArray = Object.values(country.currencies);
                document.getElementById('currency').textContent = currencyArray[0].name;
            } else {
                document.getElementById('currency').textContent = 'N/A';
            }

            if (country.languages) {
                const languageArray = Object.values(country.languages);
                document.getElementById('languages').textContent = languageArray.join(', ');
            } else {
                document.getElementById('languages').textContent = 'N/A';
            }

            const flagImg = document.getElementById('flagImg');
            flagImg.src = country.flags.png;
            flagImg.alt = `Official Flag of ${country.name.common}`;

            card.style.display = 'block';
        })
        .catch(error => {
            if (error.message === 'Country not found') {
                errorDiv.textContent = 'Could not find that country. Please verify your spelling.';
            } else {
                errorDiv.textContent = 'A network error occurred. Please try again later.';
            }
        });
});
