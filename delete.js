document.getElementById("deleteForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const trackingId = document.getElementById("trackingId").value;

  try {
    const res = await fetch(`http://localhost:5000/api/delivery/delete/${trackingId}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (data.success) {
      alert("✅ Delivery deleted successfully!");
    } else {
      alert("❌ " + data.message);
    }

  } catch (err) {
    alert("⚠️ Error: " + err.message);
  }
});
