import express from 'express';
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// make app

import router from './router.js';
router(app);
// input app

app.listen(3000);
console.log("Server started at Port 3000...");
// run app in server