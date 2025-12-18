const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
let allDeliveries = [];

// ✅ Fetch all deliveries from backend
async function fetchAllDeliveries() {
  tableBody.innerHTML = "<tr><td colspan='7' class='text-center'>Loading...</td></tr>";

  try {
    const res = await fetch("http://localhost:5000/api/delivery/all");
    const data = await res.json();

    if (data.success && data.deliveries.length > 0) {
      allDeliveries = data.deliveries;
      renderTable(allDeliveries);
    } else {
      tableBody.innerHTML = "<tr><td colspan='7' class='text-center'>No deliveries found</td></tr>";
    }
  } catch (err) {
    tableBody.innerHTML = `<tr><td colspan='7' class='text-center text-danger'>Error: ${err.message}</td></tr>`;
  }
}

// ✅ Render deliveries in table
function renderTable(deliveries) {
  if (!deliveries || deliveries.length === 0) {
    tableBody.innerHTML = "<tr><td colspan='7' class='text-center'>No matching results</td></tr>";
    return;
  }

  tableBody.innerHTML = deliveries.map(d => `
    <tr>
      <td>${d.trackingId || '-'}</td>
      <td>${d.name || d.customerName || '-'}</td>
      <td>${d.address || '-'}</td>
      <td>${d.contactNumber || '-'}</td>
      <td>${d.deliveryPerson || '-'}</td>
      <td>${d.deliveryContact || '-'}</td>
      <td><span class="badge bg-${d.status === 'Delivered' ? 'success' : d.status === 'In Transit' ? 'warning' : 'secondary'}">${d.status || '-'}</span></td>
    </tr>
  `).join("");
}

// ✅ Apply filters
function applyFilters() {
  const searchText = searchInput.value.toLowerCase();
  const statusValue = statusFilter.value;

  const filtered = allDeliveries.filter(d =>
    (statusValue === "All" || d.status === statusValue) &&
    ((d.name && d.name.toLowerCase().includes(searchText)) ||
     (d.customerName && d.customerName.toLowerCase().includes(searchText)) ||
     (d.trackingId && d.trackingId.toLowerCase().includes(searchText)))
  );

  renderTable(filtered);
}

// ✅ Event listeners
searchInput.addEventListener("input", applyFilters);
statusFilter.addEventListener("change", applyFilters);

// ✅ Load deliveries when page opens
window.onload = fetchAllDeliveries;
