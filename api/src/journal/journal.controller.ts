import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { UpdateJournalEntryDto } from './dto/update-journal-entry.dto';
import { JournalService } from './journal.service';

@Controller('entries')
export class JournalController {
  constructor(private readonly journal: JournalService) {}

  @Get()
  findAll() {
    return this.journal.findAll();
  }

  @Get('stats/summary')
  stats() {
    return this.journal.stats();
  }

  @Get('stats/timeseries')
  timeseries(@Query('days') days?: string) {
    return this.journal.timeseries(days ? Number(days) : 30);
  }

  @Get('stats/heatmap')
  heatmap(@Query('days') days?: string) {
    return this.journal.heatmap(days ? Number(days) : 90);
  }

  @Get('stats/word-distribution')
  wordDistribution() {
    return this.journal.wordDistribution();
  }

  @Get('stats/day-of-week')
  dayOfWeek() {
    return this.journal.dayOfWeek();
  }

  @Get('tags/summary')
  tagSummary() {
    return this.journal.tagSummary();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.journal.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateJournalEntryDto) {
    return this.journal.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateJournalEntryDto,
  ) {
    return this.journal.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.journal.remove(id);
  }
}
