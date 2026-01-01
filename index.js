import { createSignal, effect } from "./liquid.js";

const [getValue, setValue] = createSignal(0);

const buttonSelector = document.getElementById("increment-btn");

buttonSelector.addEventListener("click", () => {
  setValue(getValue() + 1);
});

const pValue = document.getElementById("increment-value");
const pValueDouble = document.getElementById("increment-value-double");

effect(() => {
  const v = getValue();
  pValue.textContent = v;
  pValueDouble.textContent = v * 2;
});
