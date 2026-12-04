import { Injectable } from '@nestjs/common';

// 1. (A) Student Service with findAll, findOne, insert, update, delete
@Injectable()
export class StudentService {
  findAll(): string {
    return 'Hello world';
  }

  findOne(id: number): string {
    return `Hello world (id: ${id})`;
  }

  insert(): string {
    return 'Hello world';
  }

  update(id: number): string {
    return `Hello world (updated id: ${id})`;
  }

  delete(id: number): string {
    return `Hello world (deleted id: ${id})`;
  }
}
