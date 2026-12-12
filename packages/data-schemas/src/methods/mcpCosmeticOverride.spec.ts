import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createModels } from '~/models';
import { createMethods } from '~/methods';

/** Goes through `createModels` and `createMethods` on purpose: an upstream merge once dropped the
 *  registration from both indexes, and nothing failed until an admin saved an icon. */
describe('MCP cosmetic overrides', () => {
  let server: MongoMemoryServer;
  let methods: ReturnType<typeof createMethods>;
  const admin = new mongoose.Types.ObjectId();

  beforeAll(async () => {
    server = await MongoMemoryServer.create();
    await mongoose.connect(server.getUri());
    createModels(mongoose);
    methods = createMethods(mongoose);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await server.stop();
  });

  it('creates one override per server and updates it in place', async () => {
    await methods.upsertCosmeticOverride('docs', { title: 'Docs' }, admin);
    const updated = await methods.upsertCosmeticOverride('docs', { iconPath: '/i.png' }, admin);

    expect(updated).toMatchObject({ serverName: 'docs', title: 'Docs', iconPath: '/i.png' });
    expect(await methods.getAllCosmeticOverrides()).toHaveLength(1);
  });

  it('reads and deletes an override by server name', async () => {
    expect(await methods.getCosmeticOverride('docs')).toMatchObject({ title: 'Docs' });
    await methods.deleteCosmeticOverride('docs');
    expect(await methods.getCosmeticOverride('docs')).toBeNull();
  });
});
