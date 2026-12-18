import { Module } from '@nestjs/common';
import { MatchPostsController } from './match-posts.controller';
import { MatchPostsService } from './match-posts.service';

@Module({
  controllers: [MatchPostsController],
  providers: [MatchPostsService],
})
export class MatchPostsModule {}
