import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { AgentInfo, TaskRequest, TaskResult } from '../shared/types.js';

const app = express();
app.use(express.json());

// Mock database of agents
const agentCluster: AgentInfo[] = [
    {
        id: 'agent-1',
        name: 'Agent Alpha',
        url: 'http://localhost:4001',
        tags: ['math', 'logic'],
        rating: 4.8
    },
    {
        id: 'agent-2',
        name: 'Agent Beta',
        url: 'http://localhost:4002',
        tags: ['creative', 'writing'],
        rating: 4.2
    }
];

// Root Agent Logic: Select the best agent for the task
function selectAgent(tags: string[]): AgentInfo | null {
    const candidates = agentCluster.filter(agent =>
        tags.every(tag => agent.tags.includes(tag))
    );

    if (candidates.length === 0) return null;

    // Sort by rating descending
    return candidates.sort((a, b) => b.rating - a.rating)[0];
}

app.post('/task/execute', async (req, res) => {
    const { task, tags } = req.body as TaskRequest;
    const taskId = uuidv4();

    console.log(`[RootAgent] Received task: ${task} [${tags.join(', ')}]`);

    const selectedAgent = selectAgent(tags);

    if (!selectedAgent) {
        return res.status(404).json({
            error: 'No suitable agent found for the given tags.'
        });
    }

    console.log(`[RootAgent] Selected agent: ${selectedAgent.name} (${selectedAgent.url})`);

    try {
        // In a real scenario, this would be an HTTP call to the agent's URL
        // For now, we simulate a successful execution
        const result: TaskResult = {
            taskId,
            agentId: selectedAgent.id,
            output: `Result for task "${task}" from ${selectedAgent.name}`,
            status: 'success'
        };

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to execute task on selected agent' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Root Agent running on port ${PORT}`);
});
