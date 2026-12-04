import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  it('should return allMethods message', () => {
    expect(appController.allMethods()).toBe('Handles all HTTP methods!');
  });

  it('should return primes between 1 and 10', () => {
    expect(appController.getPrimes(1, 10)).toEqual([2, 3, 5, 7]);
  });

  it('should return page 2 record range (5 per page)', () => {
    expect(appController.getPage(2)).toEqual({ pageNo: 2, start: 6, end: 10 });
  });
});
