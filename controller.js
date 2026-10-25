import mongoose from 'mongoose';

await mongoose.connect('mongodb+srv://brjabeguero_db_user:mongomongo@cluster0.zuifxxu.mongodb.net/StudentDatabase?retryWrites=true&w=majority');
// connect to mongodb atlas server

const Student = mongoose.model('Student', {
  stdnum: String,
  fname: String,
  lname: String,
  age: Number
}, 'studentData');
// studentData collection we shall target

export const homepage = (req, res) => {
    res.send('Welcome to the uhhhh hi');
};
// homepage

// POST /save-student
export const saveStudent = async (req, res) => {
	const { stdnum, fname, lname, age } = req.body;
	const newStudent = new Student({ stdnum, fname, lname, age });
	const result = await newStudent.save();
	res.send({ inserted: Boolean(result) });
}; 
// gets req input, make new obj, save ts, check if success via obj

// POST /update
export const updateStudent = async (req, res) => {
	const { fname } = req.body;
	await Student.updateOne({ fname: fname }, { $set: { lname: 'Parker' } });
};
// gets req input, updates lname to Parker

// POST /remove-user
export const removeUser = async (req, res) => {
	const { stdnum } = req.body;
	await Student.deleteOne({ stdnum: stdnum });
};
// gets req input, deletes one by stdnum

// POST /remove-all-user
export const removeAllUser = async (req, res) => {
	const result = await Student.deleteMany({});
	res.send({ deleted: result.acknowledged });
};
// delete all, check if success via obj

// GET /user
export const getUser = async (req, res) => {
	const result = await Student.find({ stdnum: req.query.stdnum });
	res.send(result);
};
// gets req input, finds student by stdnum

// GET /members
export const getMembers = async (req, res) => {
	const result = await Student.find({});
	res.send(result);
};
// finds every student 