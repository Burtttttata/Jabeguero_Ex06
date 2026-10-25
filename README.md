# User Management System API

## Author
Bart Greg Jabeguero

## Code Description
A simple user management using Express, Mongoose, and Needle to manage student records in MongoDB Atlas

### index.js: 
Server setup

### controller.js: 
Database logic and stuff

### router.js: 
API route

### test.js: 
API tester

### GET /:
Welcome message

### POST /save-student: 
Saves/Adds new student ({ inserted: true })

### POST /update: 
Updates student's last name (to Parker)

### POST /remove-user: 
Removes student by stdnum

### POST /remove-all-user: 
Removes all students ({ deleted: true })

### GET /user: 
Finds student by stdnum (returns array)

### GET /members: 
Finds all students (returns array)

## How to Use

### 1. `npm install`
Install dependencies

### 2. `node index.js`
Run server

### 3. `node test.js`
Run client


