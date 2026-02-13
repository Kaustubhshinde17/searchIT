const { search } = require('google-sr');

async function test() {
    console.log("Testing Image Search for 'SpaceX'...");
    try {
        const results = await search({ query: 'SpaceX', type: 'images', limit: 5 });
        console.log("Results:", results);
    } catch (e) {
        console.error("Error:", e);
    }
}

test();
