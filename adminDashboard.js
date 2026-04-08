protectPage();

async function fetchAllUsers() {
  try {
    const res = await fetch(`${BASE_URL}/api/admin/users`, {
      headers: {
        "Authorization": `Bearer ${getToken()}`
      }
    });

    const users = await res.json();
    const container = document.getElementById("usersContainer");
    container.innerHTML = "";

    users.forEach(user => {
      const div = document.createElement("div");
      div.className = "user-card";
      div.innerHTML = `
        <p><b>Name:</b> ${user.name}</p>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Role:</b> ${user.role}</p>
      `;
      container.appendChild(div);
    });

    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

jobs.forEach(job => {
  console.log(job.title, job.status);
});

  } catch (err) {
    alert("Failed to load users");
  }
}

fetchAllUsers();
