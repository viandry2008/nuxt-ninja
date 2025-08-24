<script setup >
    const {id} = useRoute().params;
    const {data : product} = await useFetch(`https://fakestoreapi.com/products/${id}`,{key: id});

    if (!product.value) {
        throw createError({statusCode: 404, statusMessage: 'Product Not Found',fatal: true});
    }

    definePageMeta({
        layout: 'products' 
    });
</script>

<template>
    <div>
        <Head>
            <Title>Nuxt Dojo | {{ product.title }}</Title>
            <Meta name="description" :content="product.description" />
        </Head>

       <product-details :product="product"/>
    </div>
</template>

<style scoped>

</style>