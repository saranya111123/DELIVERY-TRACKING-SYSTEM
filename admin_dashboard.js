const API_URL = "http://localhost:5000/api/delivery";

// Add new delivery
document.getElementById("addForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    trackingId: document.getElementById("trackingId").value,
    customerName: document.getElementById("customerName").value,
    deliveryPerson: document.getElementById("deliveryPerson").value,
    contactNumber: document.getElementById("contactNumber").value,
    address: document.getElementById("address").value
  };

  const res = await fetch(`${API_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await res.json();
  alert(result.message);
  loadDeliveries();
});

// Load all deliveries
async function loadDeliveries() {
  const res = await fetch(`${API_URL}/all`);
  const data = await res.json();

  const table = document.getElementById("deliveryTable");
  table.innerHTML = "";

  data.deliveries.forEach((d) => {
    const row = `
      <tr>
        <td>${d.trackingId}</td>
        <td>${d.customerName}</td>
        <td>${d.deliveryPerson}</td>
        <td>${d.contactNumber}</td>
        <td>${d.status}</td>
        <td>
          <select onchange="updateStatus('${d._id}', this.value)">
            <option value="Pending" ${d.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="In Transit" ${d.status === "In Transit" ? "selected" : ""}>In Transit</option>
            <option value="Delivered" ${d.status === "Delivered" ? "selected" : ""}>Delivered</option>
          </select>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

loadDeliveries();

// Update status
async function updateStatus(id, status) {
  await fetch(`${API_URL}/update/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  alert("Status updated");
  loadDeliveries();
}

