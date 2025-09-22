<template>
  <div class="p-6 flex flex-col items-center gap-12">
    <!-- Page Header -->
    <Card class="w-full max-w-4xl p-6">
      <h1 class="text-3xl font-bold mb-4 text-center">Know More About Us</h1>
      <p class="text-gray-700 text-center">
        We are a team of passionate developers and designers creating amazing web applications.
        Scroll down to see more about our team and values.
      </p>
    </Card>

    <!-- Team Section -->
    <div class="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <Card class="flex flex-col items-center gap-4 p-6 shadow-lg rounded-xl">
        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png" shape="circle" size="xlarge" />
        <h2 class="text-xl font-semibold">Jenna Thompson</h2>
        <p class="text-gray-600 text-center">Front-end Developer specializing in Vue and React applications.</p>
        <Button label="Connect" icon="pi pi-user" class="mt-2" />
      </Card>

      <Card class="flex flex-col items-center gap-4 p-6 shadow-lg rounded-xl">
        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/asiyajavayant.png" shape="circle" size="xlarge" />
        <h2 class="text-xl font-semibold">Isabel Garcia</h2>
        <p class="text-gray-600 text-center">UI/UX Designer creating modern and intuitive user interfaces.</p>
        <Button label="Connect" icon="pi pi-user" class="mt-2" />
      </Card>

      <Card class="flex flex-col items-center gap-4 p-6 shadow-lg rounded-xl">
        <Avatar image="https://primefaces.org/cdn/primevue/images/avatar/onyamalimba.png" shape="circle" size="xlarge" />
        <h2 class="text-xl font-semibold">Xavier Mason</h2>
        <p class="text-gray-600 text-center">Back-end Developer focused on scalable and secure systems.</p>
        <Button label="Connect" icon="pi pi-user" class="mt-2" />
      </Card>
    </div>

    <!-- Company Stats -->
    <div class="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
      <Card class="p-6 bg-primary text-primary-contrast rounded-xl shadow-lg">
        <h3 class="text-2xl font-bold">850K</h3>
        <p>Customers</p>
      </Card>
      <Card class="p-6 bg-primary text-primary-contrast rounded-xl shadow-lg">
        <h3 class="text-2xl font-bold">$1.5M</h3>
        <p>Revenue</p>
      </Card>
      <Card class="p-6 bg-primary text-primary-contrast rounded-xl shadow-lg">
        <h3 class="text-2xl font-bold">140K</h3>
        <p>Sales</p>
      </Card>
    </div>
  </div>
</template>

<script setup>
import Card from 'primevue/card';
import Button from 'primevue/button';
import Avatar from 'primevue/avatar';
</script>

<style scoped>
/* Optional: Add animation on scroll */
</style>
