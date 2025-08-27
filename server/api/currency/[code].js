export default defineEventHandler(async (event) => {

    const { code } = event.context.params;
    const { currentcyKey } = useRuntimeConfig();

    const uri = `https://api.currencyapi.com/v3/latest?currencies=${code}`;
    const { data } = await $fetch(uri, {
        headers: {
            apikey: currentcyKey
        }
    })

    return data;
})