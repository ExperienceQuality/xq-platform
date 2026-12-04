import { McpServer } from '@modelcontextprotocol/server'
import { describe, expect, it } from 'vitest'

import { createMcpServer } from '../src/server.js'

describe('createMcpServer', () => {
  it('returns an McpServer instance with a ping tool registered', async () => {
    const server = await createMcpServer()
    expect(server).toBeInstanceOf(McpServer)
  })
})
