protectPage();

const form = document.getElementById("jobForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const company = document.getElementById("company").value;
  const location = document.getElementById("location").value;
  const description = document.getElementById("description").value;

  try {
    const res = await fetch(`${BASE_URL}/api/jobs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
      },
      body: JSON.stringify({
        title,
        company,
        location,
        description
      })
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Job post failed");
      return;
    }

    alert("Job posted successfully ✅");
    form.reset();
  } catch (err) {
    alert("Server error");
  }
});
