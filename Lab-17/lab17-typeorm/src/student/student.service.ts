import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(Student)
    private studentRepo: Repository<Student>,
  ) {}

  findAll() {
    return this.studentRepo.find();
  }

  async findOne(id: number) {
    const student = await this.studentRepo.findOneBy({ StudentID: id });
    if (!student) {
      throw new NotFoundException('Student not found');
    }
    return student;
  }

  create(dto: CreateStudentDto) {
    if (
      !dto ||
      !dto.StudentName ||
      typeof dto.StudentAge !== 'number' ||
      !dto.StudentGender ||
      !dto.StudentRollNo ||
      typeof dto.StudentSemester !== 'number'
    ) {
      throw new BadRequestException('Please provide all student fields');
    }

    const student = this.studentRepo.create({
      StudentName: dto.StudentName,
      StudentAge: dto.StudentAge,
      StudentGender: dto.StudentGender,
      StudentRollNo: dto.StudentRollNo,
      StudentSemester: dto.StudentSemester,
    });
    return this.studentRepo.save(student);
  }

  async update(id: number, dto: UpdateStudentDto) {
    const student = await this.findOne(id);
    if (dto.StudentName) student.StudentName = dto.StudentName;
    if (typeof dto.StudentAge === 'number') student.StudentAge = dto.StudentAge;
    if (dto.StudentGender) student.StudentGender = dto.StudentGender;
    if (dto.StudentRollNo) student.StudentRollNo = dto.StudentRollNo;
    if (typeof dto.StudentSemester === 'number') {
      student.StudentSemester = dto.StudentSemester;
    }
    return this.studentRepo.save(student);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.studentRepo.delete({ StudentID: id });
    return { deleted: true, msg: 'Student deleted' };
  }
}
