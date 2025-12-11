const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();


app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));


mongoose.connect("mongodb://localhost:27017/todoDB")
    .then(() => console.log("MongoDB connecté"))
    .catch(err => console.log(err));


const taskSchema = new mongoose.Schema({
    name: String,
     completed: { type: Boolean, default: false }
});


const Task = mongoose.model("Task", taskSchema);


app.post("/toggle", async (req, res) => {
    const taskId = req.body.id;
    const task = await Task.findById(taskId);
    if (task) {
        task.completed = !task.completed; 
        await task.save();
    }
    res.redirect("/"); 
});

app.get("/", async (req, res) => {
    const tasks = await Task.find(); 
    res.sendFile(__dirname + "/views/index.html");
});


app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post("/add", async (req, res) => {
    const newTask = new Task({ name: req.body.task });
    await newTask.save();
    res.redirect("/");
});

app.post("/delete", async (req, res) => {
    await Task.findByIdAndDelete(req.body.id);
    res.redirect("/");
});


app.listen(3000, () => console.log("Serveur démarré : http://localhost:3000"));
