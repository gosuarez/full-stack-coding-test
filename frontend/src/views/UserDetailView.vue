<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import axios, { type AxiosResponse } from 'axios';
import type { UserDetails } from '@/models';

const route = useRoute();

const user = ref<UserDetails>();
const isLoading = ref<boolean>(true);
const error = ref<string>();

onMounted(async () => {
  try {
    const userId = route.params.userId;
    const response: AxiosResponse<UserDetails> = await axios.get(`http://localhost:3000/user/${userId}`);

    user.value = response.data;
  } catch (e) {
    error.value = 'Unable to load user details.';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <main>
    <button @click="$router.back()">Back</button>
    <h1>User Details</h1>

    <p v-if="isLoading">Loading user details...</p>

    <p v-else-if="error">{{ error }}</p>

    <section v-else-if="user">
      <dl>
        <dt>ID</dt>
        <dd>{{ user.id }}</dd>

        <dt>Last Name</dt>
        <dd>{{ user.last_name }}</dd>

        <dt>First Name</dt>
        <dd>{{ user.first_name }}</dd>

        <dt>Email</dt>
        <dd>{{ user.email }}</dd>
      </dl>

      <h2>Favourites</h2>
      <ul>
        <li v-for="favourite in user.favourites" :key="favourite">
          {{ favourite }}
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
button {
  margin-bottom: 1rem;
}

dl {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 0.5rem 1rem;
  margin: 1rem 0;
}

dt {
  font-weight: bold;
}

h2 {
  margin-top: 1.5rem;
}
</style>
