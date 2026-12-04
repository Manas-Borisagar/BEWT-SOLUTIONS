# Lab 02 — ES6 language features

**Level:** Beginner  
**Course area:** JavaScript foundations

## What this lab teaches

ES6 added clearer ways to declare variables, write small functions, combine strings and arrays, and extract values from objects. Learn each feature by comparing its behavior and choosing the syntax that makes the data flow easiest to follow. const prevents rebinding a variable; it does not freeze an array or object.

### Practical use

These are everyday tools used in React components, Node services, and browser code. Understanding the behavior matters more than memorizing punctuation.

## Setup

Run browser examples in an HTML page or use a JavaScript runtime for console programs.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
const first = "Asha";
let count = 1;
count = count + 1;
console.log(first, count);
```

## Exercise-by-exercise solution guide

### 1. Compare var, let, and const with simple examples.

**Solution approach:** Try the same variable inside a block with var, let, and const. Explain function scope versus block scope, reassignment, and that const objects can still be edited.

### 2. Use an arrow function that accepts two numbers and returns their sum.

**Solution approach:** Write const add = (a, b) => a + b; then call add(2, 3). The expression after the arrow is returned automatically.

### 3. Use a template literal to show a student name, age, and branch in one sentence.

**Solution approach:** Use a backtick-delimited string with dollar-brace expressions for the student name, age, and branch.

### 4. Extract values from an array and properties from an object with destructuring.

**Solution approach:** Use const [first, second] = names and const { name, age } = student. Match each variable to its source value.

### 5. Copy an array with spread and combine two arrays.

**Solution approach:** Use const copy = [...firstArray] and const combined = [...firstArray, ...secondArray]. Spread makes a shallow copy.

### 6. Use a rest parameter to accept and display several numbers.

**Solution approach:** Define function showNumbers(...numbers); the rest parameter collects all arguments into an array.

### 7. Use a default name when a function is called without an argument.

**Solution approach:** Use function greet(name = "Guest"). The default applies when the argument is omitted or undefined.

### 8. Use for...in to display each property name and value in a student object.

**Solution approach:** Use for (const key in student), then print key and student[key]. This iterates enumerable property keys.

### 9. Use for...of to display each name in a student array.

**Solution approach:** Use for (const name of names) to iterate values in an array.

### 10. Demonstrate forEach() and map() with numbers.

**Solution approach:** forEach() performs an action for each item; map() returns a new array, such as marks.map(mark => mark + 5).

### 11. Use filter() and find() with student marks.

**Solution approach:** filter() returns all matching students; find() returns only the first match or undefined. Try a condition such as mark >= 50.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

Show one input and trace how each feature changes it. Ask students to explain the result in words before moving to the next syntax feature.

