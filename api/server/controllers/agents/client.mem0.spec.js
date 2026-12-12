jest.mock('~/server/services/Mem0Client', () => ({
  addMemories: jest.fn().mockResolvedValue({ results: [] }),
  searchMemories: jest.fn().mockResolvedValue([]),
}));
jest.mock('~/models', () => ({
  ...jest.requireActual('~/models'),
  getRoleByName: jest.fn(),
}));

const fs = require('fs');
const { HumanMessage, AIMessage } = require('@librechat/agents/langchain/messages');
const mem0 = require('~/server/services/Mem0Client');
const db = require('~/models');
const AgentClient = require('./client');

/** Upstream gates saving on `processMemory`, which only its own memory agent sets. A merge
 *  once put that gate back, and the fork then searched Mem0 but never saved to it. */
describe('Mem0 memory', () => {
  const createClient = ({ memories = true, use = true, memory = {}, body = {} } = {}) => {
    db.getRoleByName.mockResolvedValue({ permissions: { MEMORIES: { USE: use } } });
    const client = Object.create(AgentClient.prototype);
    client.conversationId = 'convo-1';
    client.options = {
      req: {
        body,
        config: { memory },
        user: { id: 'user-1', role: 'USER', personalization: { memories } },
      },
    };
    return client;
  };
  const turn = [new HumanMessage('I live in Missoula'), new AIMessage('Noted.')];

  beforeEach(() => jest.clearAllMocks());

  it('marks the turn for saving even when the search finds nothing', async () => {
    const client = createClient();
    await client.useMemory('where do I live?');
    expect(mem0.searchMemories).toHaveBeenCalledWith('where do I live?', 'user-1', { limit: 15 });
    expect(client._mem0Enabled).toBe(true);
  });

  it.each([
    ['the user opted out', { memories: false }],
    ['the role lacks access', { use: false }],
    ['memory is disabled', { memory: { disabled: true } }],
  ])('neither searches nor marks the turn when %s', async (_name, options) => {
    const client = createClient(options);
    await client.useMemory('hi');
    expect(mem0.searchMemories).not.toHaveBeenCalled();
    expect(client._mem0Enabled).toBeUndefined();
  });

  it('saves the turn to Mem0', async () => {
    await createClient().runMemory(turn);
    expect(mem0.addMemories).toHaveBeenCalledWith(
      [
        { role: 'user', content: 'I live in Missoula' },
        { role: 'assistant', content: 'Noted.' },
      ],
      'user-1',
      { metadata: { conversation_id: 'convo-1' } },
    );
  });

  it('saves nothing from a temporary chat', async () => {
    await createClient({ body: { isTemporary: true } }).runMemory(turn);
    expect(mem0.addMemories).not.toHaveBeenCalled();
  });

  it('gates saving on the Mem0 flag, not on the processor only upstream sets', () => {
    const source = fs.readFileSync(require.resolve('./client'), 'utf8');
    expect(source).not.toMatch(/if \(this\.processMemory/);
    expect(source).toMatch(/if \(this\._mem0Enabled && !isCompactionTurn\)/);
  });
});
