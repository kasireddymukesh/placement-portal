<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const applications = ref([]);

onMounted(async () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const res = await axios.get(
    `http://localhost:5050/api/my/${user.id}`
  );

  applications.value = res.data;
});
</script>

<template>
  <div class="container">
    <h1>My Applications</h1>

    <div v-for="app in applications" :key="app.id" class="card">
      <h3>{{ app.title }}</h3>
      <p>{{ app.company_name }}</p>
      <p>{{ app.package }}</p>
      <p>Status: {{ app.status }}</p>
    </div>
  </div>
</template>

<style>
.container {
  padding: 20px;
}

.card {
  border: 1px solid #ddd;
  padding: 15px;
  margin: 10px 0;
}
</style>