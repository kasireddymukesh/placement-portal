<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const jobs = ref([]);

onMounted(async () => {
  const res = await axios.get("http://localhost:5050/api/jobs");
  jobs.value = res.data;
});

const applyJob = async (jobId) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !user.id) {
    alert("Please login first");
    return;
  }

  await axios.post("http://localhost:5050/api/apply", {
    student_id: user.id,
    job_id: jobId
  });

  alert("Applied Successfully");
};
</script>

<template>
  <div class="container">
    <h1 class="title">🚀 Available Jobs</h1>

    <div class="grid">
      <div v-for="job in jobs" :key="job.id" class="card">

        <h2 class="job-title">{{ job.title }}</h2>

        <p class="text">📄 {{ job.description }}</p>
        <p class="text">💰 {{ job.package }}</p>
        <p class="text">📍 {{ job.location }}</p>

        <button class="btn" @click="applyJob(job.id)">
          Apply Now
        </button>

      </div>
    </div>
  </div>
</template>

<style>
.container {
  padding: 30px;
  font-family: Arial, sans-serif;
  background: #f5f7fb;
  min-height: 100vh;
}

.title {
  text-align: center;
  font-size: 32px;
  margin-bottom: 30px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.job-title {
  margin-bottom: 10px;
}

.text {
  margin: 5px 0;
  color: #555;
}

.btn {
  margin-top: 15px;
  width: 100%;
  padding: 10px;
  border: none;
  background: black;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  background: #333;
}
</style>