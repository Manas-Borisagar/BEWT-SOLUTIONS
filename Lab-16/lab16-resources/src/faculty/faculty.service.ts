import { Injectable } from '@nestjs/common';
import { CreateFacultyDto } from './dto/create-faculty.dto';
import { UpdateFacultyDto } from './dto/update-faculty.dto';

@Injectable()
export class FacultyService {
  private faculties = [
    { id: 1, name: 'Dr. Mehta', department: 'CSE' },
    { id: 2, name: 'Prof. Shah', department: 'IT' },
  ];

  findAll() {
    return this.faculties;
  }

  findOne(id: number) {
    const faculty = this.faculties.find((f) => f.id === id);
    if (!faculty) return { msg: 'Faculty not found' };
    return faculty;
  }

  create(dto: CreateFacultyDto) {
    if (!dto || !dto.name || !dto.department) {
      return { msg: 'Please enter name and department' };
    }
    const newFaculty = {
      id: this.faculties.length + 1,
      name: dto.name,
      department: dto.department,
    };
    this.faculties.push(newFaculty);
    return newFaculty;
  }

  update(id: number, dto: UpdateFacultyDto) {
    const faculty = this.faculties.find((f) => f.id === id);
    if (!faculty) return { msg: 'Faculty not found' };
    if (dto.name) faculty.name = dto.name;
    if (dto.department) faculty.department = dto.department;
    return faculty;
  }

  remove(id: number) {
    const index = this.faculties.findIndex((f) => f.id === id);
    if (index === -1) return { msg: 'Faculty not found' };
    this.faculties.splice(index, 1);
    return { msg: 'Faculty deleted' };
  }
}
