const form = document.getElementById("cryptoForm");
const input = document.getElementById("cryptoInput");
const resultDiv = document.getElementById("result");

async function fetchCrypto(crypto) {
    resultDiv.innerHTML = "";

    try {
        const response = await fetch(
            `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${crypto.toLowerCase()}`
        );
        const data = await response.json();

        if (data.length === 0) {
            resultDiv.textContent = "Cryptocurrency not found";
            return;
        }

        const coin = data[0];
        resultDiv.innerHTML = `
            <h2>${coin.name}</h2>
            <p>Price: $${coin.current_price}</p>
            <p>24h Change: ${coin.price_change_percentage_24h}%</p>
        `;
    } catch (error) {
        resultDiv.textContent = "Error fetching data";
    }
}

form.addEventListener("submit", e => {
    e.preventDefault();
    const cryptoName = input.value.trim();
    if (cryptoName) {
        fetchCrypto(cryptoName);
        input.value = "";
    }
});