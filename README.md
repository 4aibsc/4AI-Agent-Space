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

- **`packages/root-agent`**: The core "brain" of the framework. It handles agent selection logic, task routing, and evaluation.
- **`packages/sdk-pioneer`**: SDK for users to initiate tasks.
- **`packages/shared`**: Common TypeScript types and schemas used across the ecosystem.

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

### Running a Pioneer Example
```bash
cd packages/sdk-pioneer
npm install
npx ts-node example.ts
```

## 📝 Agent Registration
Agents are currently registered in the Root Agent's internal registry. Future updates will include a dynamic registration API.

```json
{
  "id": "agent-1",
  "url": "https://4AI.agent/agent-1",
  "name": "agent 1",
  "tag": ["math", "logic"],
  "rating": 4.5
}
```

## How to Contribute
1. Fork the repository.
2. Create a feature branch.
3. Submit a Pull Request.

## Thank You!
Thank you for contributing to the future of agentic orchestration!

