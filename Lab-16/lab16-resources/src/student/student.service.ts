import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: 'Maanas', branch: 'CSE' },
    { id: 2, name: 'Asha', branch: 'IT' },
  ];

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    const student = this.students.find((s) => s.id === id);
    if (!student) return { msg: 'Student not found' };
    return student;
  }

  create(dto: CreateStudentDto) {
    if (!dto || !dto.name || !dto.branch) {
      return { msg: 'Please enter name and branch' };
    }
    const newStudent = {
      id: this.students.length + 1,
      name: dto.name,
      branch: dto.branch,
    };
    this.students.push(newStudent);
    return newStudent;
  }

  update(id: number, dto: UpdateStudentDto) {
    const student = this.students.find((s) => s.id === id);
    if (!student) return { msg: 'Student not found' };
    if (dto.name) student.name = dto.name;
    if (dto.branch) student.branch = dto.branch;
    return student;
  }

  remove(id: number) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) return { msg: 'Student not found' };
    this.students.splice(index, 1);
    return { msg: 'Student deleted' };
  }
}
