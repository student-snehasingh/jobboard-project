protectPage();

const jobsContainer = document.getElementById("jobsContainer");

async function fetchJobs() {
  try {
    const res = await fetch(`${BASE_URL}/api/jobs`, {
      headers: {
        "Authorization": `Bearer ${getToken()}`
      }
    });

    const jobs = await res.json();

    jobsContainer.innerHTML = "";

    jobs.forEach(job => {
      const div = document.createElement("div");
      div.className = "job-card";
      div.innerHTML = `
        <h3>${job.title}</h3>
        <p>${job.company}</p>
        <p>${job.location}</p>
        <button onclick="applyJob('${job._id}')">Apply</button>
      `;
      jobsContainer.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    alert("Failed to load jobs");
  }
}

async function applyJob(jobId) {
  try {
    const res = await fetch(`${BASE_URL}/api/applications`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${getToken()}`
      },
      body: JSON.stringify({ jobId })
    });

    const data = await res.json();
    alert(data.message || "Applied successfully ✅");
  } catch (err) {
    alert("Apply failed");
  }
}

fetchJobs();
