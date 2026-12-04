# Lab 13 — NestJS controllers

**Level:** Intermediate  
**Course area:** NestJS

## What this lab teaches

A controller groups routes. Decorators declare paths and verbs; handlers should delegate business rules to providers rather than own every detail. Return structured data and use status codes that match the action.

### Practical use

A clear API boundary helps teams review and maintain services.

## Setup

Create the framework project using its official CLI, then implement the lab in the generated project. Keep database URLs and credentials in .env.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```ts
@Controller('students')
export class StudentsController {
  @Get() findAll() { return this.studentsService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) {
    return this.studentsService.findOne(Number(id));
  }
}
```

## Exercise-by-exercise solution guide

### 1. Student helloWorld controller

**Solution approach:** Use one controller method per route and delegate logic to an injected service. Match HTTP verbs to actions.

### 2. Student CRUD controller with relevant verbs

**Solution approach:** Use one controller method per route and delegate logic to an injected service. Match HTTP verbs to actions.

### 3. Three controllers

**Solution approach:** Use one controller method per route and delegate logic to an injected service. Match HTTP verbs to actions.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Add POST and DELETE methods and describe their request and response.

