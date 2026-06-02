      function updateCost() {
        const sel = document.getElementById("net-select");
        let rate = parseFloat(sel.value) || 45;
        const kwh = parseInt(document.getElementById("kwh-slider").value);
        const cost = Math.round(kwh * rate);
        const petrolKm = kwh * 6;
        const petrolCost = Math.round((petrolKm / 100) * 8 * 200);
        const saved = petrolCost - cost;
        document.getElementById("cost-total").textContent =
          cost.toLocaleString();
        document.getElementById("cost-petrol").textContent =
          saved > 0 ? "+" + saved.toLocaleString() : saved.toLocaleString();
      }

      function updateRange() {
        const bat = parseInt(document.getElementById("bat-slider").value);
        const rng = parseInt(document.getElementById("range-slider").value);
        document.getElementById("bat-out").textContent = bat;
        document.getElementById("bat-val").textContent = bat + "%";
        document.getElementById("range-out").textContent = rng;
        document.getElementById("range-val").textContent = rng + "km";
        if (activeStation) openStation(activeStation);
      }

