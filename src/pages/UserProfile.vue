<script setup>
const { requestId } = defineProps(["requestId"]);
console.info(`Request ID: ${requestId}`);
</script>

<template>
    <h1>User Profile</h1>
</template>