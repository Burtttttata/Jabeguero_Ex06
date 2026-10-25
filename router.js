import express from 'express';
import {
    homepage,
    saveStudent,
    updateStudent,
    removeUser,
    removeAllUser,
    getUser,
    getMembers
} from './controller.js';
//import

const router = (app) => {
    app.get('/', homepage);
    app.post('/save-student', saveStudent);
    app.post('/update', updateStudent);
    app.post('/remove-user', removeUser);
    app.post('/remove-all-user', removeAllUser);
    app.get('/user', getUser);
    app.get('/members', getMembers);
};
// connect

export default router;