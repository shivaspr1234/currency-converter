const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const currencies = [
"USD","INR","EUR","GBP","JPY","AUD","CAD","CHF","CNY","SGD",
"NZD","AED","SAR","QAR","KWD","BHD","OMR","PKR","BDT","LKR",
"ZAR","RUB","HKD","THB","MYR","IDR","KRW","PHP","VND","TRY",
"BRL","MXN","ARS","EGP","NGN","KES","MAD","PLN","SEK","NOK"
];

currencies.forEach(currency => {

    let option1 = document.createElement("option");
    option1.value = currency;
    option1.textContent = currency;
    fromCurrency.appendChild(option1);

    let option2 = document.createElement("option");
    option2.value = currency;
    option2.textContent = currency;
    toCurrency.appendChild(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "INR";

async function convertCurrency() {

    const amount = document.getElementById("amount").value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    const url =
    `https://api.exchangerate-api.com/v4/latest/${from}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        const rate = data.rates[to];
        const converted = (amount * rate).toFixed(2);

        document.getElementById("result").innerHTML =
        `${amount} ${from} = ${converted} ${to}`;

    } catch(error){

        document.getElementById("result").innerHTML =
        "Error fetching exchange rate";
    }
}

document.getElementById("swapBtn").addEventListener("click", ()=>{

    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});

convertCurrency();