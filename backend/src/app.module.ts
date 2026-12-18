import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MatchPostsModule } from './match-posts/match-posts.module';
import { MatchRequestsModule } from './match-requests/match-requests.module';
import { MatchesModule } from './matches/matches.module';
import { PrismaModule } from './prisma/prisma.module';
import { TeamsModule } from './teams/teams.module';
import { VenuesModule } from './venues/venues.module';

@Module({
  imports: [
    PrismaModule,
    VenuesModule,
    TeamsModule,
    MatchPostsModule,
    MatchRequestsModule,
    MatchesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
