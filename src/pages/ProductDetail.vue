<script setup>
import { ref, watchEffect } from "vue";
// import { useRoute } from "vue-router";

const loaded = ref(false);
const error = ref(false);
const product = ref(null);

// const route = useRoute();

const { id } = defineProps(["id"])

watchEffect(() => {
  if (id) {
    fetch(`/api/products/${id}.json`)
    .then((res) => res.json())
    .then((data) => {
      product.value = data;
      loaded.value = true;
    })
    .catch((err) => {
      console.error(`Error Loading Product : ${err}`);
      error.value = true;
    });
  }
});
</script>

<template>
  <template v-if="id">
    <div v-if="loaded">
    <h1>{{ product.id }} - {{ product.name }}</h1>
    <p>Price: {{ product.price }}</p>
  </div>
  <div v-else-if="error">
    <h1>Error Loading Product: {{ route.params.id }}</h1>
  </div>
  <div v-else>
    <h1>Loading Product: {{ route.params.id }}</h1>
  </div>
  </template>
  <template v-else>
    <h1>No Products Selected.</h1>
  </template>
</template>
