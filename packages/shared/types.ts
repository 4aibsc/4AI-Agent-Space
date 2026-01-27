export type AgentTag = string;

export interface AgentInfo {
  id: string;
  url: string;
  name: string;
  tags: AgentTag[];
  rating: number;
}

export interface TaskRequest {
  id: string;
  task: string;
  tags: AgentTag[];
  metadata?: Record<string, any>;
}

export interface TaskResult {
  taskId: string;
  agentId: string;
  output: any;
  status: 'success' | 'failure';
  score?: number;
}
