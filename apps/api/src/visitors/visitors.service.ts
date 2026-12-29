import { Injectable } from '@nestjs/common';
import type { Visitor } from '@pickit/shared';
import { db } from '../prisma/db.js';

@Injectable()
export class VisitorsService {
  async create(): Promise<Visitor> {
    const visitor = await db.orm.public.Visitor.create({});
    return { id: visitor.id };
  }

  async find(id: string): Promise<Visitor | null> {
    const visitor = await db.orm.public.Visitor.where({ id }).first();
    return visitor ? { id: visitor.id } : null;
  }
}
