let internSummery = 0;

function addItemToOrder(artikel, price) {
  //Total Price
  internSummery += price;
  displayTotal();
  // add Orders
  const currentOrder = document.getElementById("addOrders");
  const newOrder = document.createElement("div");
  newOrder.classList.add("orders");
  newOrder.innerHTML = `<p >${artikel}:</p><p>${price}&euro; </p>`;
  currentOrder.appendChild(newOrder);

  console.log(price, artikel, internSummery.toFixed(2));
}

function displayTotal() {
  const currTotal = document.getElementById("gesamtValue");
  currTotal.innerHTML = internSummery.toFixed(2) + "€";
}

function totalReset() {
  internSummery = 0;

  const delTotal = document.getElementById("gesamtValue");
  delTotal.innerHTML = "";

  const delOrders = document.getElementById("addOrders");
  delOrders.innerHTML = "";

  displayTotal();
}

function orderDeliver(deliver) {
  if (deliver && internSummery > 20) {
    internSummery += deliver;
    alert(
      "Bestellung Auserhaus abgeschlossen!(2.50€) Der Gesamtpreis Beträgt   " +
        internSummery.toFixed(2) +
        "€",
    );
    totalReset();
  } else {
    alert("Mindestbestellwert von 20€ nicht erreicht");
  }
}

function order() {
  if (internSummery > 0) {
    alert(
      "Bestellung abgeschlossen! Der Gesamtpreis Beträgt   " +
        internSummery.toFixed(2) +
        "€",
      totalReset(),
    );
  } else {
    alert("Bitte geben sie eine Bestellung ein");
  }
}
