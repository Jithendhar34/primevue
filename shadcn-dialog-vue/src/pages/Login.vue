<template>
  <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
    <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>
    <form @submit.prevent="onSubmit" class="flex flex-col gap-4">
      <input
        type="email"
        v-model="email"
        placeholder="Email"
        class="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        type="password"
        v-model="password"
        placeholder="Password"
        class="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        class="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Login
      </button>
      <router-link to="/signup" class="text-sm text-blue-600 hover:underline text-center">
        Don't have an account? Sign up
      </router-link>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const email = ref("");
const password = ref("");

const onSubmit = () => {
  alert(`Email: ${email.value}\nPassword: ${password.value}`);
};
</script>
