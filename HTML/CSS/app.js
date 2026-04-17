function calculateSubtotal() {
      const fuelName = document.getElementById("fuelName");
      const pricePerLitre = parseFloat(fuelName.options[fuelName.selectedIndex].getAttribute("data-price"));
      const quantity = parseFloat(document.getElementById("quantity").value);

      if (!isNaN(pricePerLitre) && !isNaN(quantity)) {
        const subtotal = (pricePerLitre * quantity).toFixed(2);
        document.getElementById("subtotal").value = "R" + subtotal;
      } else {
        document.getElementById("subtotal").value = "";
      }
    }
let cart = [];

    function addToCart() {
      const fuelType = document.getElementById("fuelType").value;
      const fuelNameSelect = document.getElementById("fuelName");
      const fuelName = fuelNameSelect.value;
      const pricePerLitre = parseFloat(fuelNameSelect.options[fuelNameSelect.selectedIndex].getAttribute("data-price"));
      const quantity = parseFloat(document.getElementById("quantity").value);

      if (!fuelType || !fuelName || isNaN(quantity)) {
        alert("Please fill all fields.");
        return;
      }

      const subtotal = (pricePerLitre * quantity).toFixed(2);
      document.getElementById("subtotal").value = "R" + subtotal;

      // Add to cart array
      cart.push({
        type: fuelType,
        name: fuelName,
        price: pricePerLitre,
        quantity: quantity,
        subtotal: subtotal
      });

      // Update cart display
      const cartList = document.getElementById("cartList");
      cartList.innerHTML = "";
      cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.quantity}L of ${item.name} (${item.type}) @ R${item.price}/L = R${item.subtotal}`;
        cartList.appendChild(li);
      });
    }