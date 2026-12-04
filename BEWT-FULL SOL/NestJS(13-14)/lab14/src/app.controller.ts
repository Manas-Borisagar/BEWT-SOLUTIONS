import {
  BadRequestException,
  Controller,
  Get,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { AppService } from './app.service';

interface PageRange {
  pageNo: number;
  startRecord: number;
  endRecord: number;
}

const RECORDS_PER_PAGE = 5;
const MAX_PRIME_RANGE = 10000;

/** Returns true if num is a prime number. */
function isPrime(num: number): boolean {
  if (num < 2) {
    return false;
  }
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

/** Controller demonstrating NestJS route parameters. */
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // (A) GET /id/:id -> read id from route parameter and return it
  @Get('id/:id')
  getId(@Param('id', ParseIntPipe) id: number): string {
    return `ID is: ${id}`;
  }

  // (B) GET /prime/:start/:end -> return all prime numbers between start and end
  @Get('prime/:start/:end')
  getPrimes(
    @Param('start', ParseIntPipe) start: number,
    @Param('end', ParseIntPipe) end: number,
  ): number[] {
    if (start > end) {
      throw new BadRequestException('start must be less than or equal to end');
    }
    if (end - start > MAX_PRIME_RANGE) {
      throw new BadRequestException(
        `Range cannot exceed ${MAX_PRIME_RANGE} numbers`,
      );
    }

    const primes: number[] = [];
    for (let num = start; num <= end; num++) {
      if (isPrime(num)) {
        primes.push(num);
      }
    }
    return primes;
  }

  // (C) GET /page/:pageNo -> return start and end record numbers (5 per page)
  @Get('page/:pageNo')
  getPageRange(@Param('pageNo', ParseIntPipe) pageNo: number): PageRange {
    if (pageNo < 1) {
      throw new BadRequestException('pageNo must be at least 1');
    }

    const startRecord = (pageNo - 1) * RECORDS_PER_PAGE + 1;
    const endRecord = pageNo * RECORDS_PER_PAGE;

    return { pageNo, startRecord, endRecord };
  }
}
