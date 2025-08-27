export default defineEventHandler(async (event) => {

    // const { name } = getQuery(event);
    // const { age } = await readBody(event);

    const { data } = await $fetch('https://api.currencyapi.com/v3/currencies', {
        headers: {
            apikey: 'cur_live_mFWBCDiRSeBVTky3jg9NaiR02EpnX7HkOLdCpD3W'
        }
    })


    // return {
    //     message: `Hello, ${name || 'Guest'}! You are ${age || 'unknown age'}. Welcome to the Ninja API!`
    // }

    return data;
})