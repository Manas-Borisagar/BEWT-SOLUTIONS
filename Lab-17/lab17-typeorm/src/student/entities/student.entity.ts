import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn()
  StudentID: number;

  @Column()
  StudentName: string;

  @Column()
  StudentAge: number;

  @Column()
  StudentGender: string;

  @Column()
  StudentRollNo: string;

  @Column()
  StudentSemester: number;
}
