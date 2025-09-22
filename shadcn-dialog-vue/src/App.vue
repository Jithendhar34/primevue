<template>
  <div>
    <!-- Show Navbar only if NOT on login/signup -->
    <Navbar v-if="showNavbar" />

    <!-- Render current route -->
    <router-view />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";

const route = useRoute();

// Hide navbar on login and signup routes
const showNavbar = computed(() => {
  return route.path !== "/login" && route.path !== "/signup";
});
</script>
