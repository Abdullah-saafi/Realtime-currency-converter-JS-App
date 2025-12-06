import { countryList } from "./codes.js";

const dropDown = document.querySelectorAll(".dropDown");
const amountInputs = document.querySelectorAll(".amount input");
const showRate = document.querySelector(".exchangeRate");

const currUrl =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

for (let items of dropDown) {
  for (let code in countryList) {
    let newOpt = document.createElement("option");
    newOpt.value = code;
    newOpt.innerText = code;
    items.appendChild(newOpt);

    if (items.name === "from" && code === "USD") newOpt.selected = true;
    if (items.name === "to" && code === "PKR") newOpt.selected = true;
  }

  items.addEventListener("change", (e) => updateFlag(e.target));
}

const updateFlag = (selectElement) => {
  const countryCode = countryList[selectElement.value];
  const img = selectElement.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/shiny/48.png`;
};

const convertAmount = async () => {
  const fromCurrency = dropDown[0].value.toLowerCase();
  const toCurrency = dropDown[1].value.toLowerCase();
  const amount = parseFloat(amountInputs[0].value) || 0;

  try {
    const res = await fetch(`${currUrl}/${fromCurrency}.json`);
    const data = await res.json();

    const rate = data[fromCurrency][toCurrency];
    amountInputs[1].value = (amount * rate).toFixed(2);
    showRate.innerText = `1 ${fromCurrency.toUpperCase()} = ${rate} ${toCurrency.toUpperCase()}`;
  } catch (err) {
    console.error("Error fetching exchange rate:", err);
  }
};

amountInputs[0].addEventListener("input", convertAmount);
showRate.innerText = `1 ${fromCurrency.toUpperCase()} = ${rate} ${toCurrency.toUpperCase()}`;
dropDown.forEach((select) => select.addEventListener("change", convertAmount));

convertAmount();
