import express from 'express';
import { TaskRequest, TaskResult } from '../shared/types.js';

const app = express();
app.use(express.json());

const AGENT_NAME = process.env.AGENT_NAME || 'Mock Agent';
const AGENT_ID = process.env.AGENT_ID || 'mock-agent-1';
const PORT = process.env.PORT || 4001;

app.post('/execute', (req, res) => {
    const { id: taskId, task } = req.body as TaskRequest;

    console.log(`[${AGENT_NAME}] Received task: ${task} (ID: ${taskId})`);

    // Simulate some processing time
    setTimeout(() => {
        const result: TaskResult = {
            taskId,
            agentId: AGENT_ID,
            output: `Analysis from ${AGENT_NAME}: The task "${task}" has been processed with high accuracy.`,
            status: 'success',
            score: Math.random() * 5 // Random score for demo
        };

        console.log(`[${AGENT_NAME}] Completed task: ${taskId}`);
        res.json(result);
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`🌐 ${AGENT_NAME} active on port ${PORT}`);
});
