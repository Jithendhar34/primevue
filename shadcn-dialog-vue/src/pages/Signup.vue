<template>
  <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
    <h2 class="text-2xl font-bold mb-6 text-center">Sign Up</h2>
    <form @submit.prevent="onSubmit" class="flex flex-col gap-4">
      <input
        type="text"
        v-model="username"
        placeholder="Username"
        class="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <input
        type="email"
        v-model="email"
        placeholder="Email"
        class="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <input
        type="password"
        v-model="password"
        placeholder="Password"
        class="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
      <button
        type="submit"
        class="bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
      >
        Sign Up
      </button>
      <router-link to="/login" class="text-sm text-green-600 hover:underline text-center">
        Already have an account? Login
      </router-link>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const username = ref("");
const email = ref("");
const password = ref("");

const onSubmit = () => {
  alert(`Username: ${username.value}\nEmail: ${email.value}\nPassword: ${password.value}`);
};
</script>
