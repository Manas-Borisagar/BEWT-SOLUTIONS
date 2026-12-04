import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('getId', () => {
    it('should return the id from route parameter', () => {
      expect(appController.getId(42)).toBe('ID is: 42');
    });
  });

  describe('getPrimes', () => {
    it('should return all primes between start and end inclusive', () => {
      expect(appController.getPrimes(1, 20)).toEqual([
        2, 3, 5, 7, 11, 13, 17, 19,
      ]);
    });

    it('should handle negative start values safely', () => {
      expect(appController.getPrimes(-5, 5)).toEqual([2, 3, 5]);
    });

    it('should throw BadRequestException when start > end', () => {
      expect(() => appController.getPrimes(20, 10)).toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException when range exceeds limit', () => {
      expect(() => appController.getPrimes(1, 20000)).toThrow(
        BadRequestException,
      );
    });
  });

  describe('getPageRange', () => {
    it('should return 1 to 5 for page 1', () => {
      expect(appController.getPageRange(1)).toEqual({
        pageNo: 1,
        startRecord: 1,
        endRecord: 5,
      });
    });

    it('should return 11 to 15 for page 3', () => {
      expect(appController.getPageRange(3)).toEqual({
        pageNo: 3,
        startRecord: 11,
        endRecord: 15,
      });
    });

    it('should throw BadRequestException when pageNo < 1', () => {
      expect(() => appController.getPageRange(0)).toThrow(BadRequestException);
    });
  });
});
