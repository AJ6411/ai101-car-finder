# Car Finder
AI 101 Midterm Project
Abdullah Awaji

## Purpose
Car Finder is for college students looking for their first used car. It helps students practice comparing cars based on their budget.

## Features
1. Search by car brand or model.
2. Filter by the maximum price in dollars.
3. Compare up to two cars by sample price, year, mileage, and engine size.

## How to run
1. Extract the ZIP.
2. Double-click index.html to open the final version in Chrome or Edge.
3. Type Honda in the search box or enter a maximum price such as 12000.
4. Click Compare on any two cars. Their information shows in a table.
5. Try clicking a third car. The site shows a message asking you to remove one first.
6. Double-click tests.html to see the browser test results.

No install, token, payment, or AI API is needed. The project uses HTML, CSS, and JavaScript. JavaScript was used instead of Python because it can handle the interactive features directly in the browser.

## Before/after
Open before/index.html to see the original search and budget filter. It has no comparison feature.
Open the main index.html to see the final version.

Take a screenshot of both versions in your browser and submit them as evidence. For the second screenshot, compare two cars.

## Data and limitations
The six rows in cars.js are fictional practice examples. The car names are used for learning, but the prices, year, mileage, and engine entries are not verified listings or vehicle specifications. The website does not find real cars for sale or recommend a purchase. It does not collect personal information. It does not use an API.

## Testing
Run tests.html in your browser. If Node.js is installed, run node run-tests.cjs in the project folder. The test log records 12 checks run in Node, including no results, a negative budget, and trying to compare three cars. All 12 logic checks passed. Browser and screenshot checks still need to be performed by the student.

## GitHub issue and pull request
The project has two real local Git commits and a branch named compare-cars. The bundle preserves them. A local Git branch is not a published GitHub issue or pull request. See GITHUB_STEPS.md to create the actual issue and pull request. Document the actual URLs and screenshots after doing those steps.

## AI disclosure
Read AI_Use.md for how ChatGPT helped. Review the project, confirm the actual tests, and include the student's own decisions.
