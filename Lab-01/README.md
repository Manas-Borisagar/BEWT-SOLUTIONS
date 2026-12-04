# Lab 01 — JavaScript revision

**Level:** Beginner  
**Course area:** JavaScript foundations

## What this lab teaches

JavaScript runs inside a web page or a JavaScript runtime. In a page, a script can write to the document, respond to a click, or read a form field. To learn each task, trace three steps: what value comes in, what your code does with it, and where the result appears. A function should do one small job and return a value when another part of the program needs it.

### Practical use

These basics power button behavior, client-side form feedback, and data changes in real web applications. Browser validation gives quick feedback; a server must validate again before saving data.

## Setup

Run browser examples in an HTML page or use a JavaScript runtime for console programs.

> The code block is a focused teaching example. Framework and server snippets may rely on imports, routes, models, or project setup from the surrounding lab.

## Simple worked example

This example demonstrates the central idea. Adapt it to each task below rather than copying without understanding.

```js
console.log("Hello World");
document.write("Hello World");
alert("Hello World");
```

## Exercise-by-exercise solution guide

### 1. Display Hello World using console.log(), document.write(), and alert().

**Solution approach:** Open the browser console to see console.log(). document.write() writes into the page while it is being parsed; alert() opens a dialog. Use each only to compare output destinations.

### 2. Show how to include JavaScript in HTML with embedded and external scripts.

**Solution approach:** Place a script block in the page for embedded code; put the same JavaScript in a .js file and reference it with a script src attribute for external code.

### 3. Create a variable and print its value.

**Solution approach:** Use let score = 10; then console.log(score). The variable name identifies a value you can reuse.

### 4. Create an array of five student names and display every element.

**Solution approach:** Create a five-name array, then use for...of or forEach() to display each name.

### 5. Write a function that accepts two numbers and returns their sum.

**Solution approach:** Define function add(a, b) { return a + b; } and call add(3, 4). Keep output separate from the function.

### 6. Check whether a number is odd or even using if-else.

**Solution approach:** Use number % 2 === 0 for even; otherwise the number is odd. The remainder operator checks divisibility.

### 7. Print numbers 1–10 with both for and while loops.

**Solution approach:** A for loop groups initialization, condition, and update. A while loop repeats while its condition stays true; increment inside the loop.

### 8. Use alert(), prompt(), and confirm() to ask for a name and show a welcome message.

**Solution approach:** Read the name with prompt(), show confirm() and branch on its true/false result, then display a welcome with alert(). Handle Cancel as well.

### 9. Create a student object with name, age, and enrollment number; display its properties.

**Solution approach:** Create a student object with name, age, and enrollmentNumber fields, then read each property by dot notation.

### 10. Change a heading and the page background when a button is clicked.

**Solution approach:** Give the button an id. On click, set heading.textContent and document.body.style.backgroundColor.

### 11. Handle a mouse click and a keyboard event on an HTML element.

**Solution approach:** Add click and keydown listeners with addEventListener(). For keyboard events, focus the element and inspect event.key.

### 12. Validate a name and mobile number with simple conditions and a regular expression.

**Solution approach:** Trim the name and check it is not empty. For a 10-digit mobile number, test /^[0-9]{10}$/; formats vary by country.

### 13. Pass a callback function to another function and invoke it.

**Solution approach:** Write function runTask(callback) { callback(); } and call it with a named function. A callback is a function passed as a value.

## Teaching checkpoints

1. Ask learners to predict the output before running the code.
2. Test one normal input, one boundary input, and one invalid input.
3. Explain which parts belong in the browser and which must be checked on the server.
4. Change one requirement and ask learners to adapt the implementation.

## Notes for real projects

For every example, ask: where does the value come from, where does the result go, and what changes if the input is empty?

