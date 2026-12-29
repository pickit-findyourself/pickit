import { Controller, Get, Module, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AccountId, AuthGuard } from './auth.guard.js';
import { AuthModule } from './auth.module.js';
import { AuthService } from './auth.service.js';

@Controller('private')
@UseGuards(AuthGuard)
class PrivateController {
  @Get()
  getAccount(@AccountId() accountId: string) {
    return { accountId };
  }
}

@Module({ imports: [AuthModule], controllers: [PrivateController] })
class TestAppModule {}

async function createApp() {
  const module = await Test.createTestingModule({
    imports: [TestAppModule],
  }).compile();
  const app = module.createNestApplication();
  await app.init();
  return { app, auth: module.get(AuthService) };
}

describe('AuthModule', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('accepts an issued token and exposes the same account id', async () => {
    vi.stubEnv('JWT_SECRET', 'test-secret-that-is-at-least-32-characters');
    const { app, auth } = await createApp();
    const token = await auth.issueAccessToken('account-123');
    await request(app.getHttpServer())
      .get('/private')
      .set('Authorization', `Bearer ${token}`)
      .expect(200, { accountId: 'account-123' });
    await app.close();
  });

  it('rejects a missing authorization header', async () => {
    vi.stubEnv('JWT_SECRET', 'test-secret-that-is-at-least-32-characters');
    const { app } = await createApp();
    await request(app.getHttpServer()).get('/private').expect(401);
    await app.close();
  });

  it('rejects a token signed with another key', async () => {
    vi.stubEnv('JWT_SECRET', 'test-secret-that-is-at-least-32-characters');
    const { app } = await createApp();
    const token = await new JwtService({
      secret: 'another-secret-that-is-at-least-32-characters',
    }).signAsync({ sub: 'account-123' });
    await request(app.getHttpServer())
      .get('/private')
      .set('Authorization', `Bearer ${token}`)
      .expect(401);
    await app.close();
  });

  it('rejects an expired token', async () => {
    vi.stubEnv('JWT_SECRET', 'test-secret-that-is-at-least-32-characters');
    const { app } = await createApp();
    const token = await new JwtService({
      secret: process.env.JWT_SECRET,
    }).signAsync({ sub: 'account-123' }, { expiresIn: -1 });
    await request(app.getHttpServer())
      .get('/private')
      .set('Authorization', `Bearer ${token}`)
      .expect(401);
    await app.close();
  });

  it('fails module creation without JWT_SECRET', async () => {
    vi.stubEnv('JWT_SECRET', '');
    await expect(createApp()).rejects.toThrow(
      'JWT_SECRET must be set and at least 32 characters long',
    );
  });

  it('sets issued access tokens to expire after 1800 seconds', async () => {
    vi.stubEnv('JWT_SECRET', 'test-secret-that-is-at-least-32-characters');
    const { app, auth } = await createApp();
    const token = await auth.issueAccessToken('account-123');
    const payload = await new JwtService({
      secret: process.env.JWT_SECRET,
    }).decode<{
      iat: number;
      exp: number;
    }>(token);
    expect(payload!.exp - payload!.iat).toBe(1800);
    await app.close();
  });
});
