# Lab 01 — Complete simple solutions

These examples follow the updated manual. Keep the snippets small and run them one at a time. Browser examples belong inside an HTML page. The teaching website shows only its short demo and hints; these full answers are kept here for study.

## 1. Three ways to display Hello World

```html
<script>
  console.log("Hello World");
  document.write("Hello World");
  alert("Hello World");
</script>
```

Open the browser console for the first result. The second writes in the page during parsing. The third opens a dialog.

## 2. Embedded and external JavaScript

Embedded in the HTML file:

```html
<script>
  console.log("Embedded script");
</script>
```

External file:

```html
<script src="app.js"></script>
```

Put `console.log("External script");` inside app.js. Keep the script tag near the end of body so the page elements exist before the script runs.

## 3. Create and print a variable

```js
let studentName = "Asha";
console.log(studentName);
```

## 4. Store and display five names

```js
const names = ["Asha", "Ravi", "Mina", "Dev", "Ira"];
for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}
```

The loop starts at index 0 because JavaScript arrays are zero-indexed.

## 5. Function that returns a sum

```js
function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}
console.log(add(4, 6));
```

## 6. Odd or even

```js
const number = 7;
if (number % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}
```

The remainder after dividing an even number by 2 is 0.

## 7. Print 1 through 10 with two loops

```js
for (let number = 1; number <= 10; number++) {
  console.log(number);
}

let number = 1;
while (number <= 10) {
  console.log(number);
  number++;
}
```

The while loop must update number inside the loop or it will never finish.

## 8. Use alert, prompt, and confirm

```js
alert("Welcome!");
const name = prompt("What is your name?");
const wantsWelcome = confirm("Show a welcome message?");
if (name && wantsWelcome) {
  alert("Welcome, " + name + "!");
} else {
  alert("Welcome!");
}
```

Cancel in prompt returns null, so check that a name exists before joining it into a message.

## 9. Student object and properties

```js
const student = {
  name: "Asha",
  age: 19,
  enrollmentNumber: "E101"
};
console.log(student.name);
console.log(student.age);
console.log(student.enrollmentNumber);
```

## 10. Change heading and background on a button click

```html
<h1 id="heading">Before click</h1>
<button id="changeButton">Change page</button>
<script>
  const heading = document.getElementById("heading");
  const button = document.getElementById("changeButton");

  button.addEventListener("click", function () {
    heading.textContent = "The heading changed";
    document.body.style.backgroundColor = "lightblue";
  });
</script>
```

The DOM is the browser's object representation of the HTML page. JavaScript finds an element, then changes one of its properties.

## 11. Handle mouse and keyboard events

```html
<button id="eventButton">Click or focus, then press a key</button>
<p id="eventResult">Waiting for an event</p>
<script>
  const button = document.getElementById("eventButton");
  const result = document.getElementById("eventResult");

  button.addEventListener("click", function () {
    result.textContent = "Mouse clicked";
  });

  button.addEventListener("keydown", function (event) {
    result.textContent = "Key pressed: " + event.key;
  });
</script>
```

A button can receive keyboard focus. Press Tab to focus it, then press a key.

## 12. Validate name and mobile number

```html
<form id="studentForm">
  <label>Name <input id="name" required></label>
  <label>Mobile <input id="mobile" required></label>
  <button>Check</button>
  <p id="message"></p>
</form>
<script>
  document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const nameIsValid = /^[A-Za-z ]+$/.test(name);
    const mobileIsValid = /^[0-9]{10}$/.test(mobile);
    const message = document.getElementById("message");

    if (!nameIsValid) {
      message.textContent = "Enter a name using letters and spaces.";
    } else if (!mobileIsValid) {
      message.textContent = "Enter a 10-digit mobile number.";
    } else {
      message.textContent = "The details look valid.";
    }
  });
</script>
```

This simple rule assumes a 10-digit number. Real products must choose a country-aware phone number format. Always repeat validation on the server.

## 13. Pass a callback to a function

```js
function finishTask(callback) {
  console.log("Task finished");
  callback();
}

function showMessage() {
  console.log("Callback called");
}

finishTask(showMessage);
```

A callback is a function passed to another function so it can be called later.

