<script setup lang="ts">

import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import axios, { type AxiosResponse } from 'axios';
import type { UserDetails } from '@/models';

const route = useRoute();

const user = ref<UserDetails>();
const loading = ref<boolean>(true);
const error = ref<string>();

onMounted(async () => {
  try {
    const userId = route.params.userId as string;
    const response: AxiosResponse = await axios.get(`http://localhost:3000/user/${userId}`);
    user.value = response.data;
  } catch (e) {
    error.value = 'Unable to load this user.';
  } finally {
    loading.value = false;
  }
});

</script>

<template>
  <main>
    <button @click="$router.back()">Back</button>
    <h1>User Details</h1>

    <p v-if="loading">Loading...</p>

    <p v-else-if="error" class="error">{{ error }}</p>

    <div v-else-if="user" class="details">
      <dl>
        <dt>Id</dt>
        <dd>{{ user.id }}</dd>

        <dt>Last Name</dt>
        <dd>{{ user.last_name }}</dd>

        <dt>First Name</dt>
        <dd>{{ user.first_name }}</dd>

        <dt>Email</dt>
        <dd><a :href="`mailto:${user.email}`">{{ user.email }}</a></dd>

        <dt>Favourites</dt>
        <dd>
          <ul v-if="user.favourites.length">
            <li v-for="(favourite, index) in user.favourites" :key="index">
              {{ favourite }}
            </li>
          </ul>
          <span v-else>No favourites</span>
        </dd>
      </dl>
    </div>
  </main>
</template>

<style scoped>
  .details {
    margin-top: 1rem;
  }

  dl {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 0.5rem 1.5rem;
    margin: 0;
  }

  dt {
    font-weight: bold;
  }

  dd {
    margin: 0;
  }

  dd ul {
    margin: 0;
    padding-left: 1.2rem;
  }

  .error {
    color: red;
  }
</style>
