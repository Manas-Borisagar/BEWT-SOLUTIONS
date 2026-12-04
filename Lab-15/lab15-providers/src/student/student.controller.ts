import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from '@nestjs/common';
import { StudentService } from './student.service';

// 2. (A) Combine StudentController and StudentService
@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get()
  findAll(): string {
    return this.studentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): string {
    return this.studentService.findOne(id);
  }

  @Post()
  insert(): string {
    return this.studentService.insert();
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number): string {
    return this.studentService.update(id);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number): string {
    return this.studentService.delete(id);
  }
}
