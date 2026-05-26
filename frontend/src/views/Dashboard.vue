<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const user = JSON.parse(localStorage.getItem("user")) || {};

const goToJobs = () => {
  router.push("/jobs");
};

const goToApplications = () => {
  router.push("/applications");
};

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  router.push("/");
};
</script>

<template>
  <div class="page">

    <!-- TOP HEADER -->
    <div class="header">
      <div>
        <h1>🎓 Student Dashboard</h1>
        <p>Welcome back, {{ user.name || "Student" }} 👋</p>
      </div>

      <button class="logout" @click="logout">
        Logout
      </button>
    </div>

    <!-- MAIN GRID -->
    <div class="grid">

      <!-- PROFILE CARD -->
      <div class="card profile">
        <h2>👤 Profile</h2>
        <p><b>Name:</b> {{ user.name || "-" }}</p>
        <p><b>Email:</b> {{ user.email || "-" }}</p>
      </div>

      <!-- QUICK ACTIONS -->
      <div class="card actions">
        <h2>⚡ Quick Actions</h2>

        <button @click="goToJobs">🚀 View Jobs</button>
        <button @click="goToApplications">📄 My Applications</button>
      </div>

      <!-- INFO CARD -->
      <div class="card info">
        <h2>📢 Tips</h2>
        <ul>
          <li>Apply only relevant jobs</li>
          <li>Keep your profile updated</li>
          <li>Check applications daily</li>
        </ul>
      </div>

    </div>

  </div>
</template>

<style>
.page {
  min-height: 100vh;
  background: #f4f6f9;
  font-family: Arial;
  padding: 30px;
}

/* HEADER */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
}

.header p {
  margin: 5px 0 0;
  color: gray;
}

/* GRID */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

/* CARDS */
.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

/* BUTTONS */
button {
  display: block;
  width: 100%;
  margin-top: 10px;
  padding: 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: black;
  color: white;
  transition: 0.3s;
}

button:hover {
  background: #333;
}

/* LOGOUT */
.logout {
  width: auto;
  background: crimson;
  padding: 10px 20px;
}

.logout:hover {
  background: darkred;
}
</style>