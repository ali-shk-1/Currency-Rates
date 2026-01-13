const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

const selects = document.querySelectorAll("select");
const fromCurr = document.querySelector("select[name='from']");
const toCurr = document.querySelector("select[name='to']");
const amountInput = document.querySelector("input");
const resultText = document.querySelector(".result");
const btn = document.querySelector(".main-btn");
const swapBtn = document.querySelector(".swap");

/* Populate dropdowns */
selects.forEach(select => {
  for (let code in countryList) {
    const option = document.createElement("option");
    option.value = code;
    option.innerText = code;

    if (select.name === "from" && code === "USD") option.selected = true;
    if (select.name === "to" && code === "PKR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", e => {
    updateFlag(e.target);
    updateRate();
  });
});

/* Fetch rate */
async function updateRate() {
  let amount = amountInput.value || 1;
  const res = await fetch(`${BASE_URL}/${fromCurr.value}`);
  const data = await res.json();

  const rate = data.rates[toCurr.value];
  const final = (amount * rate).toFixed(2);

  resultText.innerText = `${amount} ${fromCurr.value} = ${final} ${toCurr.value}`;
}

/* Update flag */
function updateFlag(el) {
  const code = el.value;
  const img = el.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryList[code]}/flat/64.png`;
}

/* Swap currencies */
swapBtn.addEventListener("click", () => {
  [fromCurr.value, toCurr.value] = [toCurr.value, fromCurr.value];
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateRate();
});

btn.addEventListener("click", updateRate);
window.addEventListener("load", updateRate);
