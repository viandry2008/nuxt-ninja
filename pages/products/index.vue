<template>
    <div>
        <!-- <h1>Welcome ini products!</h1> -->
         <div class="grid grid-cols-4 gap-5">
            <div v-for="p in products">
                <ProductCard :product="p" :key="p.id" />
            </div>
         </div>
    </div>
</template>

<script setup>
import ProductCard from '~/components/ProductCard.vue';

    definePageMeta({
        layout: 'products'
    });

    const {data : products} = await useFetch('https://fakestoreapi.com/products');

    useHead({
        title: 'Products - Nuxt Dojo',
        meta: [
            { name: 'description', content: 'A starter template for Nuxt 3 with TailwindCSS' },
        ],
    });
</script>
  
<style scoped>
/* Add your styles here */
</style>