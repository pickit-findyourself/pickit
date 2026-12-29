export const VISITOR_ID_HEADER = 'x-visitor-id';

export type Visitor = { id: string };

export type VisitorStorage = {
  get(): Promise<string | null>;
  set(id: string): Promise<void>;
};

export async function ensureVisitor(
  baseUrl: string,
  storage: VisitorStorage,
): Promise<Visitor> {
  const storedId = await storage.get();

  if (storedId) {
    const response = await fetch(`${baseUrl}/visitors/me`, {
      headers: { [VISITOR_ID_HEADER]: storedId },
    });

    if (response.ok) return (await response.json()) as Visitor;
    if (response.status !== 401) {
      throw new Error(`Visitor lookup failed: ${response.status}`);
    }
  }

  const response = await fetch(`${baseUrl}/visitors`, { method: 'POST' });
  if (!response.ok)
    throw new Error(`Visitor creation failed: ${response.status}`);

  const visitor = (await response.json()) as Visitor;
  await storage.set(visitor.id);
  return visitor;
}
