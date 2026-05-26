<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();

const company = JSON.parse(localStorage.getItem("company"));

// If company not logged in → redirect
if (!company || !company.id) {
  alert("Please login as company first");
  router.push("/");
}

const jobs = ref([]);

const title = ref("");
const description = ref("");
const packageOffered = ref("");
const location = ref("");

// GET JOBS
onMounted(async () => {
  const res = await axios.get("http://localhost:5050/api/jobs");
  jobs.value = res.data;
});

// CREATE JOB
const createJob = async () => {
  try {
    await axios.post("http://localhost:5050/api/jobs", {
      company_id: company.id,
      title: title.value,
      description: description.value,
      package: packageOffered.value,
      location: location.value
    });

    alert("Job Created Successfully");

    // refresh jobs
    const res = await axios.get("http://localhost:5050/api/jobs");
    jobs.value = res.data;

    // clear inputs
    title.value = "";
    description.value = "";
    packageOffered.value = "";
    location.value = "";

  } catch (error) {
    console.log(error);
    alert("Error creating job");
  }
};
</script>

<template>
  <div class="container">

    <h1>🏢 Company Dashboard</h1>
    <h3 v-if="company">{{ company.name }}</h3>

    <!-- JOB FORM -->
    <div class="form">
      <input v-model="title" placeholder="Job Title" />
      <input v-model="description" placeholder="Description" />
      <input v-model="packageOffered" placeholder="Package (e.g. 6 LPA)" />
      <input v-model="location" placeholder="Location" />

      <button @click="createJob">Create Job</button>
    </div>

    <hr />

    <!-- JOB LIST -->
    <h2>📌 All Jobs</h2>

    <div v-for="job in jobs" :key="job.id" class="card">
      <h3>{{ job.title }}</h3>
      <p><b>Company:</b> {{ job.company_name }}</p>
      <p><b>Package:</b> {{ job.package }}</p>
      <p><b>Location:</b> {{ job.location }}</p>
    </div>

  </div>
</template>

<style>
.container {
  padding: 20px;
  font-family: Arial;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 300px;
  margin-bottom: 20px;
}

input {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  padding: 10px;
  background: black;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background: #333;
}

.card {
  border: 1px solid #ddd;
  padding: 15px;
  margin-top: 10px;
  border-radius: 5px;
}
</style>