import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import axios from 'axios';
import { AgentInfo, TaskRequest, TaskResult } from '../shared/types.js';

const app = express();
app.use(express.json());

// In-memory agent cluster (simulating a database)
const agentCluster: AgentInfo[] = [
    {
        id: 'math-agent-1',
        name: 'Math Genius Agent',
        url: 'http://localhost:4001',
        tags: ['math', 'logic'],
        rating: 4.8
    },
    {
        id: 'creative-agent-1',
        name: 'Creative Writer Agent',
        url: 'http://localhost:4002',
        tags: ['creative', 'writing'],
        rating: 4.2
    }
];

// Helper to select best agent
function selectAgent(tags: string[]): AgentInfo | null {
    const candidates = agentCluster.filter(agent =>
        tags.every(tag => agent.tags.includes(tag))
    );

    if (candidates.length === 0) return null;

    return candidates.sort((a, b) => b.rating - a.rating)[0];
}

// Endpoint for Pioneer to submit tasks
app.post('/task/execute', async (req, res) => {
    const { task, tags } = req.body as TaskRequest;
    const taskId = uuidv4();

    console.log(`[RootAgent] New Task: "${task}" | Tags: [${tags.join(', ')}]`);

    const selectedAgent = selectAgent(tags);

    if (!selectedAgent) {
        console.warn(`[RootAgent] No agent found for tags: ${tags.join(', ')}`);
        return res.status(404).json({ error: 'No suitable agent found.' });
    }

    console.log(`[RootAgent] Routing to: ${selectedAgent.name} at ${selectedAgent.url}`);

    try {
        // ACTUAL CALL to the selected worker agent
        const agentResponse = await axios.post(`${selectedAgent.url}/execute`, {
            id: taskId,
            task,
            tags
        });

        const result: TaskResult = agentResponse.data;
        console.log(`[RootAgent] Task ${taskId} completed by ${selectedAgent.name}`);

        res.json(result);
    } catch (error: any) {
        console.error(`[RootAgent] Error communicating with agent ${selectedAgent.id}:`, error.message);
        res.status(502).json({ error: 'Agent communication failure.' });
    }
});

// Endpoint for Agents to register themselves (Dynamic Registration Concept)
app.post('/agent/register', (req, res) => {
    const agent = req.body as AgentInfo;

    // Basic validation
    if (!agent.id || !agent.url || !agent.tags) {
        return res.status(400).json({ error: 'Invalid agent registration data.' });
    }

    agentCluster.push(agent);
    console.log(`[RootAgent] New agent registered: ${agent.name} (${agent.id})`);
    res.status(201).json({ message: 'Registered successfully.' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Root Agent (Brain) orchestrating on port ${PORT}`);
});
