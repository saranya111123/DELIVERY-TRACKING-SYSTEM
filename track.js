async function trackDelivery() {
  const trackingId = document.getElementById("trackingId").value;
  const resultDiv = document.getElementById("result");

  if (!trackingId) {
    alert("Please enter a tracking ID");
    return;
  }

  const res = await fetch(`http://localhost:5000/api/delivery/track/${trackingId}`);
  const data = await res.json();

  if (data.success) {
    const d = data.delivery;
    resultDiv.innerHTML = `
      <h3>Delivery Details</h3>
      <p><strong>Tracking ID:</strong> ${d.trackingId}</p>
      <p><strong>Customer Name:</strong> ${d.name}</p>
      <p><strong>Address:</strong> ${d.address}</p>
      <p><strong>Contact:</strong> ${d.contactNumber}</p>
      <p><strong>Delivery Person:</strong> ${d.deliveryPerson}</p>
      <p><strong>Status:</strong> ${d.status}</p>
    `;
  } else {
    resultDiv.innerHTML = `<p style="color:red;">${data.message}</p>`;
  }
}
