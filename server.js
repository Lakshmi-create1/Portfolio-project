const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect('mongodb://127.0.0.1:27017/portfolioDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const projectSchema = new mongoose.Schema({
  title: String
});

const Project = mongoose.model('Project', projectSchema);

// Add project
app.get('/add-project', async (req, res) => {
 const p = new Project({ title: "Peer Skill Exchange Platform" });
  await p.save();
  res.send("Project Added");
});

// Get projects
app.get('/projects', async (req, res) => {
  const data = await Project.find();
  res.json(data);
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});