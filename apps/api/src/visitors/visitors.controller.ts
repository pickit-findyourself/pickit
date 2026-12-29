import {
  Controller,
  Get,
  Headers,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { VISITOR_ID_HEADER, type Visitor } from '@pickit/shared';
import { VisitorsService } from './visitors.service.js';

@Controller('visitors')
export class VisitorsController {
  constructor(private readonly visitors: VisitorsService) {}

  @Post()
  create(): Promise<Visitor> {
    return this.visitors.create();
  }

  @Get('me')
  async me(@Headers(VISITOR_ID_HEADER) id?: string): Promise<Visitor> {
    if (!id) throw new UnauthorizedException();
    const visitor = await this.visitors.find(id);
    if (!visitor) throw new UnauthorizedException();
    return visitor;
  }
}
