<template>
    <div>
        <h1>Welcome ini halaman about!</h1>
        <div>{{ data }}</div>
    </div>
</template>

<script setup>
// Add your script logic here
    // const { data } = await useFetch('/api/ninja?name=nuxt3',{
    //     method: 'post',
    //     body: {
    //         age: 20
    //     }
    // });
    // const { data } = await useFetch('/api/ninja')
     const { data } = await useFetch('/api/currency/USD')
</script>

<style scoped>
/* Add your styles here */
</style>