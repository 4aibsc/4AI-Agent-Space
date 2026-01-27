<div align="center">
 <img src="https://github.com/soonchain/4AI-Agent-Space/blob/main/img/Agent%20Space.png" alt="4AI Agent Space" width="900"/>
  
<br>

<a href="https://4bsc.ai"><img src="https://img.shields.io/badge/Website-4bsc.ai-FCBC19?style=plastic&logo=googlechrome&logoColor=white" /></a> &nbsp;
<a href="https://twitter.com/4ai"><img src="https://img.shields.io/twitter/follow/4ai"></a> &nbsp;
<a href="https://t.me/4ai"><img src="https://img.shields.io/badge/Telegram-4AI-FCBC19?style=plastic&logo=telegram&logoColor=white" /></a> &nbsp;
<a href="https://discord.gg/kyVHRQSFyg"><img src="https://img.shields.io/discord/1359770110310744156?color=FCBC19&label=Discord&logo=discord&logoColor=white&style=plastic" /></a> &nbsp;
<a href="https://docs.4bsc.ai"><img src="https://img.shields.io/badge/Gitbook-Read_Docs-FCBC19?style=plastic&logo=gitbook&logoColor=white" /></a>

</div>

## Agent Space Introduction
Agent Space is an open-source framework that automatically selects the appropriate agent based on task requirements, executes the task, evaluates the results, and returns the result.

## 4AI Agent Space Framework

![Alt text](https://github.com/soonchain/4AI-Agent-Space/blob/main/img/Agent_Space.png)

## 🏗 Project Structure

The project is organized as a modular monorepo:

- **`packages/mock-agent`**: A template for creating worker agents that perform the actual tasks.
- **`packages/root-agent`**: The core "brain" of the framework. It handles agent selection, task routing via HTTP, and dynamic registration.

## 🚀 Components

### 🔥 Pioneer (SDK)
The entry point. Users send tasks with specific tags.
```typescript
import { submitTask } from '@4ai/pioneer-sdk';
await submitTask('Calculate 2+2', ['math']);
```

### 🧠 Root Agent (Server)
The Master Agent that filters the `Agent Cluster` based on tags and rating. It uses a selection algorithm to find the most suitable executor.

### 🌐 Agent Cluster
A collection of specialized agents. Each agent is registered with specific capabilities (tags) and is evaluated by the Root Agent.

## 🛠 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation
```bash
npm install
```

### Running the Root Agent
```bash
cd packages/root-agent
npm install
npx ts-node index.ts
```

### Running the Mock Agents
You can run multiple instances of the mock agent with different personalities:

```bash
cd packages/mock-agent
npm install
npm run start:math      # Starts on port 4001
# In another terminal:
npm run start:creative  # Starts on port 4002
```

### Running a Pioneer Example
```bash
cd packages/sdk-pioneer
npm install
npx ts-node example.ts
```

## 📝 Agent Registration
Agents can be registered statically in the Root Agent or dynamically via the registration API:

**Endpoint:** `POST /agent/register`
```json
{
  "id": "agent-xyz",
  "url": "http://localhost:5000",
  "name": "New Dynamic Agent",
  "tags": ["translation", "search"],
  "rating": 5.0
}
```

## How to Contribute
1. Fork the repository.
2. Create a feature branch.
3. Submit a Pull Request.

## Thank You!
Thank you for contributing to the future of agentic orchestration!

