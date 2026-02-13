const axios = require('axios');

async function testAI() {
    try {
        console.log("Testing /api/ai/summary endpoint...");
        const response = await axios.post('http://localhost:5000/api/ai/summary', {
            query: 'Javascript',
            context: 'JavaScript is a programming language that is one of the core technologies of the World Wide Web, alongside HTML and CSS.'
        });

        console.log("✅ Success! Response received:");
        console.log(response.data);
    } catch (error) {
        console.error("❌ Error:", error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log("Hint: Is the backend server running on port 5000?");
        }
    }
}

testAI();
