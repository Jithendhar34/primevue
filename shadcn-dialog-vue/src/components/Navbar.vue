<template>
  <Menubar :model="menuItems">
    <!-- Logo -->
    <template #start>
      <span class="inline-flex items-center gap-2 px-2 py-2">
        <svg width="35" height="40" viewBox="0 0 35 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8">
          <!-- SVG Paths here -->
        </svg>
        <span class="text-xl font-semibold">PRIME<span class="text-primary">APP</span></span>
      </span>
    </template>

    <!-- Menu Items -->
    <template #item="{ item }">
      <RouterLink
        v-if="!item.items"
        :to="item.to"
        class="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-md"
      >
        <i :class="item.icon"></i>
        <span>{{ item.label }}</span>
      </RouterLink>

      <div v-else class="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-md cursor-pointer">
        <i :class="item.icon"></i>
        <span>{{ item.label }}</span>
      </div>
    </template>

    <!-- Right: Search + Avatar -->
    <template #end>
      <div class="flex items-center gap-3">
        <InputText placeholder="Search" class="w-32 sm:w-auto" />
        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" />
      </div>
    </template>
  </Menubar>
</template>

<script setup>
import { ref } from "vue";
import { RouterLink } from "vue-router";

const menuItems = ref([
  { label: "Home", icon: "pi pi-home", to: "/" },
  { label: "About Us", icon: "pi pi-info-circle", to: "/about" },
  { label: "Contact Us", icon: "pi pi-envelope", to: "/contact" },
  {
    label: "Documents",
    icon: "pi pi-file",
    items: [
      { label: "New", icon: "pi pi-plus", shortcut: "⌘+N" },
      { label: "Search", icon: "pi pi-search", shortcut: "⌘+S" },
    ],
  },
  {
    label: "Profile Menu",
    icon: "pi pi-user",
    items: [
      { label: "Settings", icon: "pi pi-cog", shortcut: "⌘+O" },
      { label: "Messages", icon: "pi pi-inbox", badge: 2 },
      { label: "Logout", icon: "pi pi-sign-out", shortcut: "⌘+Q" },
    ],
  },
]);
</script>

<style scoped>
.router-link-active {
  font-weight: 600;
  color: #0d6efd;
}
</style>
