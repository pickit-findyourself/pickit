import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module.js';
import { BookmarksModule } from './bookmarks/bookmarks.module.js';
import { MagazinesModule } from './magazines/magazines.module.js';
import { QuestionsModule } from './questions/questions.module.js';
import { ResultsModule } from './results/results.module.js';
import { SharesModule } from './shares/shares.module.js';
import { VisitorsModule } from './visitors/visitors.module.js';

@Module({
  imports: [
    VisitorsModule,
    AuthModule,
    QuestionsModule,
    ResultsModule,
    SharesModule,
    MagazinesModule,
    BookmarksModule,
  ],
})
export class AppModule {}
