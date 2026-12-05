<script setup>
</script>

<template>
    <h1>User</h1>
    <RouterView name="header" />
    <RouterView v-slot="{Component}">
        <Component :is="Component" :request-id="$route.query.requestId" />
    </RouterView>
    <RouterView name="footer" />
</template>

