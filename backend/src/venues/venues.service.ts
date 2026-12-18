import { Injectable, NotFoundException } from '@nestjs/common';
import { VenueType } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';

export interface VenueQuery {
  region?: string;
  type?: VenueType;
  indoor?: boolean;
}

@Injectable()
export class VenuesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(query: VenueQuery) {
    return this.prisma.venue.findMany({
      where: { region: query.region, type: query.type, indoor: query.indoor },
      orderBy: { name: 'asc' },
    });
  }

  async findOne(id: string) {
    const venue = await this.prisma.venue.findUnique({
      where: { id },
      include: { surfaces: true },
    });
    if (!venue) throw new NotFoundException('구장을 찾을 수 없습니다.');
    return venue;
  }

  async findAvailability(id: string, date: Date) {
    await this.findOne(id);
    return this.prisma.venueAvailabilitySlot.findMany({
      where: { venueId: id, date },
      orderBy: [{ surfaceId: 'asc' }, { startTime: 'asc' }],
    });
  }
}
