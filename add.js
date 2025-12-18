
document.getElementById("addForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const trackingId = document.getElementById("trackingId").value;
  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const contactNumber = document.getElementById("contactNumber").value;
  const deliveryPerson = document.getElementById("deliveryPerson").value;
  const deliveryContact = document.getElementById("deliveryContact").value;

  const deliveryData = {
    trackingId,
    name,
    address,
    contactNumber,
    deliveryPerson,
    deliveryContact,
  };

  try {
    const res = await fetch("http://localhost:5000/api/delivery/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(deliveryData),
    });

    const data = await res.json();
    if (res.ok) {
      alert("Delivery added successfully!");
      document.getElementById("addForm").reset();
    } else {
      alert("Error: " + data.message);
    }
  } catch (error) {
    alert("Server error: " + error.message);
  }
});


