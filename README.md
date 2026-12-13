# Assignment 1: BMI Calculator with Routing in Node.js

**Student Name:** Yegor Pribylev  
**Group:** `SE-2514`

## Objective

Practice Node.js and Express.js fundamentals, HTTP request handling (`GET` and `POST`), routing, form body parsing with middleware, server-side and client-side input validation, and dynamic HTML responses by building a BMI (Body Mass Index) Calculator web application.

## Technologies Used

- **Node.js** — server-side JavaScript runtime environment
- **Express.js** — web framework for routing and middleware
- **HTML5 & CSS3** — form layout, responsive styling, and color-coded category display
- **JavaScript** — client-side and server-side validation

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
   *(or `node server.js`)*
3. Open `http://localhost:3000` in your browser.

---

## Steps & Screenshots

### Step 1: Project Initialization and Express Installation

Initialized the Node.js project using `npm init -y`, installed Express with `npm install express`, and configured `.gitignore` to exclude `node_modules/` and `.env`.

![Step 1: Project Initialization](screenshots/step1-init.png)

### Step 2: HTML Form and Client-Side Validation

Created `index.html` with a responsive form (`action="/calculate-bmi"`, `method="POST"`) for weight (kg) and height (m), plus client-side validation to verify positive finite numbers before submission, and styled the page in `style.css`.

![Step 2: HTML Form](screenshots/step2-form.png)

### Step 3: Express Server and Routing

Configured `server.js` to listen on port `3000`, enabled `express.urlencoded({ extended: true })` middleware, and implemented `GET /`, `GET /style.css`, and `POST /calculate-bmi` routes.

![Step 3: Express Server Running](screenshots/step3-server.png)

### Step 4: BMI Calculation Results by Category

Implemented the formula `BMI = weight / (height * height)` and categorized results as **Underweight**, **Normal weight**, **Overweight**, or **Obese** with color-coded visual display.

![Step 4: BMI Calculation Results](screenshots/step4-results.png)

### Step 5: Input Validation and Error Handling

Implemented both client-side and server-side checks to reject empty inputs, non-numeric values, zero, and negative numbers with clear error messages and HTTP `400` status on invalid server requests.

![Step 5: Validation Error](screenshots/step5-validation.png)

---

## Summary & Reflection

Through this assignment, I learned how the HTTP request–response cycle works in a Node.js + Express backend: serving an HTML form on `GET /`, parsing submitted form data with `express.urlencoded`, validating user input on both client and server sides, calculating the BMI value, and returning a styled HTML response.

## AI Tools Disclosure

- **AI Assistant:** Used to help understand the Node.js, Express.js, and HTTP routing fundamentals applied in this assignment, as well as to assist in structuring and formatting this `README.md` report. All application code was written and tested independently.
