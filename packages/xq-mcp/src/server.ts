import { McpServer } from '@modelcontextprotocol/server'

import { createTools } from './factory.js'
import { serverInfo } from './variables.js'

export async function createMcpServer(): Promise<McpServer> {
  const server = new McpServer(
    {
      name: serverInfo.name,
      version: serverInfo.version,
    },
    {
      capabilities: {
        tools: {},
      },
    },
  )

  const tools = await createTools()
  for (const tool of tools) {
    server.registerTool(
      tool.name,
      {
        description: tool.description,
        inputSchema: tool.inputSchema,
      },
      async (input) => {
        const output = await tool.handler(input)
        return {
          content: [{ type: 'text', text: JSON.stringify(output) }],
        }
      },
    )
  }

  return server
}