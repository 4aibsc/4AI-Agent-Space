import axios from 'axios';

async function submitTask(task: string, tags: string[]) {
    try {
        console.log(`➡️ Sending task to Root Agent: "${task}" with tags: [${tags.join(', ')}]`);

        // In actual usage, this should point to the Root Agent's URL
        const response = await axios.post('http://localhost:3000/task/execute', {
            task,
            tags
        });

        console.log('✅ Result received:');
        console.log(JSON.stringify(response.data, null, 2));
    } catch (error: any) {
        if (error.response) {
            console.error(`❌ Error (${error.response.status}): ${error.response.data.error}`);
        } else {
            console.error('❌ Error:', error.message);
        }
    }
}

// Example calls
async function runExamples() {
    await submitTask('Calculate 25 * 4', ['math', 'logic']);
    console.log('---');
    await submitTask('Write a poem about AI', ['creative', 'writing']);
    console.log('---');
    await submitTask('Hack the planet', ['hacking']); // Should fail selection
}

runExamples();
