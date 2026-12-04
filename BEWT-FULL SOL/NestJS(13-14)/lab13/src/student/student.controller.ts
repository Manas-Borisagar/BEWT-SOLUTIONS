import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
} from "@nestjs/common";

@Controller("student")
export class StudentController {
  // GET /student -> fetch all students
  @Get()
  findAll(): string {
    return "This action returns all students";
  }

  // GET /student/:id -> fetch one student by numeric id
  @Get(":id")
  findOne(@Param("id", ParseIntPipe) id: number): string {
    return `This action returns student with id ${id}`;
  }

  // POST /student -> insert a new student
  @Post()
  insert(): string {
    return "This action inserts a new student";
  }

  // PUT /student/:id -> update an existing student by numeric id
  @Put(":id")
  update(@Param("id", ParseIntPipe) id: number): string {
    return `This action updates student with id ${id}`;
  }

  // DELETE /student/:id -> delete a student by numeric id
  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number): string {
    return `This action deletes student with id ${id}`;
  }
}
