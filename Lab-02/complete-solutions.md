# Lab 02 — Complete simple solutions

These examples follow the updated ES6 manual. Try each snippet separately and explain the result before running it.

## 1. var, let, and const

```js
var oldStyle = "function scoped";
let changeable = "can change";
const fixedBinding = "cannot reassign";

changeable = "updated";
console.log(oldStyle, changeable, fixedBinding);
```

Use let when a binding must change and const otherwise. const does not make an object's properties immutable.

## 2. Arrow function that adds two numbers

```js
const add = (first, second) => first + second;
console.log(add(4, 6));
```

The expression is returned automatically because the body has no braces.

## 3. Student details with a template literal

```js
const name = "Asha";
const age = 19;
const branch = "Computer Science";
const sentence = `Student ${name} is ${age} and studies ${branch}.`;
console.log(sentence);
```

Template literals use backticks and interpolate expressions inside ${...}.

## 4. Array and object destructuring

```js
const colors = ["black", "white"];
const [firstColor, secondColor] = colors;

const student = { name: "Asha", age: 19 };
const { name, age } = student;

console.log(firstColor, secondColor, name, age);
```

The names on the left receive values by position for arrays and by property name for objects.

## 5. Copy and combine arrays with spread

```js
const first = ["Asha", "Ravi"];
const copy = [...first];
const second = ["Mina", "Dev"];
const combined = [...first, ...second];

console.log(copy);
console.log(combined);
```

Spread creates a shallow copy. Nested objects inside the array are still shared references.

## 6. Rest parameter

```js
function showNumbers(...numbers) {
  console.log(numbers);
}
showNumbers(2, 4, 6, 8);
```

The rest parameter collects the remaining arguments into an array.

## 7. Default parameter

```js
function welcome(name = "Student") {
  console.log("Welcome, " + name);
}
welcome("Asha");
welcome();
```

## 8. for...in with a student object

```js
const student = { name: "Asha", age: 19, branch: "CS" };
for (const property in student) {
  console.log(property, student[property]);
}
```

for...in iterates property names. Use it for object keys, not array values.

## 9. for...of with student names

```js
const names = ["Asha", "Ravi", "Mina"];
for (const name of names) {
  console.log(name);
}
```

for...of iterates values in an array.

## 10. forEach() and map()

```js
const marks = [60, 70, 80];

marks.forEach(function (mark) {
  console.log(mark);
});

const bonusMarks = marks.map(function (mark) {
  return mark + 5;
});
console.log(bonusMarks);
```

forEach() performs an action for each element. map() returns a new array.

## 11. filter() and find()

```js
const students = [
  { name: "Asha", mark: 78 },
  { name: "Ravi", mark: 42 },
  { name: "Mina", mark: 91 }
];

const passed = students.filter(function (student) {
  return student.mark >= 50;
});
const firstHighScorer = students.find(function (student) {
  return student.mark >= 80;
});

console.log(passed);
console.log(firstHighScorer);
```

filter() returns all matches. find() returns the first match, or undefined when there is no match.

