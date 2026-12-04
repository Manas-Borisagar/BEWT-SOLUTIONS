jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}));
jest.mock('typeorm', () => ({
  Column: () => () => undefined,
  Entity: () => () => undefined,
  PrimaryGeneratedColumn: () => () => undefined,
  Repository: class {},
}));

import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { StudentService } from './student.service';

describe('StudentService', () => {
  let service: StudentService;

  const mockStudent: Student = {
    StudentID: 1,
    StudentName: 'Maanas',
    StudentAge: 20,
    StudentGender: 'Male',
    StudentRollNo: '24010101031',
    StudentSemester: 4,
  };

  const mockRepo = {
    find: jest.fn().mockResolvedValue([mockStudent]),
    findOneBy: jest.fn().mockResolvedValue(mockStudent),
    create: jest.fn().mockImplementation((dto) => ({ ...dto })),
    save: jest.fn().mockResolvedValue(mockStudent),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(() => {
    service = new StudentService(mockRepo as unknown as Repository<Student>);
  });

  it('should return all students', async () => {
    expect(await service.findAll()).toEqual([mockStudent]);
  });

  it('should find one student by id', async () => {
    expect(await service.findOne(1)).toEqual(mockStudent);
  });

  it('should create a student', async () => {
    const res = await service.create({
      StudentName: 'Maanas',
      StudentAge: 20,
      StudentGender: 'Male',
      StudentRollNo: '24010101031',
      StudentSemester: 4,
    });
    expect(res).toEqual(mockStudent);
  });

  it('should update and remove a student', async () => {
    expect(await service.update(1, { StudentSemester: 5 })).toEqual(mockStudent);
    expect(await service.remove(1)).toEqual({ deleted: true, msg: 'Student deleted' });
  });
});
