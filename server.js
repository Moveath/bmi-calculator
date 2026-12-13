const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

function renderPage(content)
{
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BMI Calculator</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="container">
        <h1>BMI Calculator</h1>
        ${content}
        <a class="back-link" href="/">Back</a>
    </div>
</body>
</html>`;
}

app.get("/", function (req, res)
{
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/style.css", function (req, res)
{
    res.sendFile(path.join(__dirname, "style.css"));
});

app.post("/calculate-bmi", function (req, res)
{
    const body = req.body || {};
    const weight = Number(body.weight);
    const height = Number(body.height);

    if (!body.weight || !body.height || !Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0)
    {
        const errorHtml = `<p class="error">Weight and height must be positive numbers.</p>`;
        res.status(400).send(renderPage(errorHtml));
        return;
    }

    const bmi = weight / (height * height);

    let category = "";
    let colorClass = "";

    if (bmi < 18.5)
    {
        category = "Underweight";
        colorClass = "underweight";
    }
    else if (bmi < 25)
    {
        category = "Normal weight";
        colorClass = "normal";
    }
    else if (bmi < 30)
    {
        category = "Overweight";
        colorClass = "overweight";
    }
    else
    {
        category = "Obese";
        colorClass = "obese";
    }

    const resultHtml = `
        <div class="result ${colorClass}">
            <p>Your BMI is: <strong>${bmi.toFixed(2)}</strong></p>
            <p>Category: <strong>${category}</strong></p>
        </div>`;

    res.send(renderPage(resultHtml));
});

app.listen(PORT, function ()
{
    console.log("Server is running at http://localhost:" + PORT);
});
