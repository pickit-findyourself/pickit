import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ensureVisitor,
  VISITOR_ID_HEADER,
  type VisitorStorage,
} from './index.js';

function storage(initial: string | null = null) {
  let value = initial;
  const mock: VisitorStorage = {
    get: async () => value,
    set: async (id) => {
      value = id;
    },
  };
  return { mock, value: () => value };
}

afterEach(() => vi.unstubAllGlobals());

describe('ensureVisitor', () => {
  it('creates and stores a visitor on first visit', async () => {
    const state = storage();
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValue(Response.json({ id: 'new-id' }, { status: 201 })),
    );

    await expect(ensureVisitor('/api', state.mock)).resolves.toEqual({
      id: 'new-id',
    });
    expect(state.value()).toBe('new-id');
  });

  it('returns the existing visitor on revisit', async () => {
    const state = storage('known-id');
    const fetchMock = vi
      .fn()
      .mockResolvedValue(Response.json({ id: 'known-id' }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(ensureVisitor('/api', state.mock)).resolves.toEqual({
      id: 'known-id',
    });
    expect(fetchMock).toHaveBeenCalledWith('/api/visitors/me', {
      headers: { [VISITOR_ID_HEADER]: 'known-id' },
    });
  });

  it('creates and stores a new visitor after 401', async () => {
    const state = storage('old-id');
    vi.stubGlobal(
      'fetch',
      vi
        .fn()
        .mockResolvedValueOnce(new Response(null, { status: 401 }))
        .mockResolvedValueOnce(
          Response.json({ id: 'new-id' }, { status: 201 }),
        ),
    );

    await expect(ensureVisitor('/api', state.mock)).resolves.toEqual({
      id: 'new-id',
    });
    expect(state.value()).toBe('new-id');
  });

  it('throws on 500 and preserves the stored visitor', async () => {
    const state = storage('known-id');
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
    );

    await expect(ensureVisitor('/api', state.mock)).rejects.toThrow('500');
    expect(state.value()).toBe('known-id');
  });
});
