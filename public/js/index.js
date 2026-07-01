let taxSwitch = document.getElementById("flexSwitchCheckDefault");
let prices = document.querySelectorAll(".price");

for (let price of prices) {
  price.setAttribute(
    "data-original-price",
    price.innerText.replace(/,/g, "")
  );
}

taxSwitch.addEventListener("change", () => {
  for (let price of prices) {
    let originalPrice = Number(
      price.getAttribute("data-original-price")
    );

    if (taxSwitch.checked) {
      price.innerText = (originalPrice * 1.18).toLocaleString("en-IN");
    } else {
      price.innerText = originalPrice.toLocaleString("en-IN");
    }
  }
});