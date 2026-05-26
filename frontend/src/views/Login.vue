<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();

const email = ref("");
const password = ref("");
const loading = ref(false);

const login = async () => {
  loading.value = true;

  try {
    const response = await axios.post(
      "http://localhost:5050/api/auth/login",
      {
        email: email.value,
        password: password.value
      }
    );

    // STORE DATA
    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    // GO TO DASHBOARD
    router.push("/dashboard");

  } catch (error) {
    const msg = error?.response?.data?.message;

    if (error?.response?.status === 404) {
      alert(msg || "User does not exist");
      router.push("/register");
    }
    else if (error?.response?.status === 401) {
      alert(msg || "Invalid Password");
    }
    else {
      alert("Something went wrong");
    }

  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="container">

    <form class="form" @submit.prevent="login">

      <h1 class="title">🔐 Login</h1>

      <input
        type="email"
        placeholder="Enter Email"
        v-model="email"
        required
      />

      <input
        type="password"
        placeholder="Enter Password"
        v-model="password"
        required
      />

      <button :disabled="loading">
        {{ loading ? "Logging in..." : "Login" }}
      </button>

    </form>

  </div>
</template>

<style>
.container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #eef2f3, #8e9eab);
  font-family: Arial;
}

.form {
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.title {
  text-align: center;
  margin-bottom: 10px;
}

input {
  padding: 12px;
  font-size: 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  outline: none;
}

input:focus {
  border-color: black;
}

button {
  padding: 12px;
  background: black;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #333;
}

button:disabled {
  background: gray;
  cursor: not-allowed;
}
</style>