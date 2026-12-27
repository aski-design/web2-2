# Assignment 2
Ansar Aldazhuman, SE2534  
ID digit: 6
## Run
    npm install
    npm start
    npm run dev
## Endpoints
GET /
GET /api/courses
GET /api/courses?level=beginner
GET /api/courses/:id
POST /api/courses
PUT /api/courses/:id
PATCH /api/courses/:id
DELETE /api/courses/:id
## Architecture
Request goes through request ID, logger and JSON parser. Then router picks the route and validation checks the body. Controller calls the model and sends the response. Model works with the JSON file. Errors go to the error handler.
## What Express replaced
routing
body reading and JSON parsing
sending JSON responses
query parsing
catching async errors
## AI usage
Claude was used to write README and Postman collection.
