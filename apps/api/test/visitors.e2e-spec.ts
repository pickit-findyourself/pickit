import { Test } from '@nestjs/testing';
import { afterAll, beforeAll, describe, it } from 'vitest';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { db } from '../src/prisma/db.js';

describe('visitors', () => {
  let app: Awaited<ReturnType<typeof createApp>>;
  let createdId: string;

  async function createApp() {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    const instance = module.createNestApplication();
    instance.setGlobalPrefix('api');
    await instance.init();
    return instance;
  }

  beforeAll(async () => {
    app = await createApp();
  });

  afterAll(async () => {
    if (createdId)
      await db.orm.public.Visitor.where({ id: createdId }).deleteFirst();
    await app.close();
    await db.close();
  });

  it('returns the issued visitor for the same id and rejects missing or unknown ids', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/visitors')
      .expect(201);
    createdId = created.body.id;

    await request(app.getHttpServer())
      .get('/api/visitors/me')
      .set('x-visitor-id', createdId)
      .expect(200)
      .expect({ id: createdId });
    await request(app.getHttpServer()).get('/api/visitors/me').expect(401);
    await request(app.getHttpServer())
      .get('/api/visitors/me')
      .set('x-visitor-id', 'missing-id')
      .expect(401);
  });
});
