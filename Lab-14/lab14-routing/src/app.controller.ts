import {
  All,
  BadRequestException,
  Controller,
  Get,
  Header,
  HttpCode,
  Param,
  ParseIntPipe,
  Redirect,
} from '@nestjs/common';

// Simple helper to check prime number
function isPrime(num: number): boolean {
  if (num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

@Controller()
export class AppController {
  // 1. (A) @All decorator -> handles any HTTP method (GET, POST, PUT, DELETE...)
  @All('all')
  allMethods(): string {
    return 'Handles all HTTP methods!';
  }

  // 2. (A) @HttpCode decorator -> sends custom HTTP status code (201)
  @Get('status')
  @HttpCode(201)
  customStatus(): string {
    return 'Response with status code 201';
  }

  // 3. (A) @Redirect decorator -> redirects to another URL
  @Get('go')
  @Redirect('https://nestjs.com', 302)
  redirectDemo(): void {}

  // 4. (A) @Header decorator -> adds custom response header
  @Get('header')
  @Header('X-Course', 'BEWT-Lab-14')
  headerDemo(): string {
    return 'Custom header X-Course added!';
  }

  // 5. (A) Route Wildcard -> matches /wild/a, /wild/a/b, etc.
  @Get('wild/*path')
  wildcardDemo(): string {
    return 'Wildcard route matched!';
  }

  // 6. (A) Get id from route parameter and print/return it
  @Get('id/:id')
  getId(@Param('id', ParseIntPipe) id: number): string {
    console.log('ID:', id);
    return `ID is: ${id}`;
  }

  // 6. (B) Get start and end from parameters and return prime numbers
  @Get('prime/:start/:end')
  getPrimes(
    @Param('start', ParseIntPipe) start: number,
    @Param('end', ParseIntPipe) end: number,
  ): number[] {
    if (start > end || end - start > 10000) {
      throw new BadRequestException('Enter valid start and end (max range 10000)');
    }

    const primes: number[] = [];
    for (let i = start; i <= end; i++) {
      if (isPrime(i)) {
        primes.push(i);
      }
    }
    return primes;
  }

  // 6. (C) Get pageNo and return start and end record number (5 per page)
  @Get('page/:pageNo')
  getPage(
    @Param('pageNo', ParseIntPipe) pageNo: number,
  ): { pageNo: number; start: number; end: number } {
    if (pageNo < 1) {
      throw new BadRequestException('pageNo must be at least 1');
    }

    const start = (pageNo - 1) * 5 + 1;
    const end = pageNo * 5;
    return { pageNo, start, end };
  }
}
