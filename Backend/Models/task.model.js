const mongoose = require("mongoose");

const taskSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, required: true },
    date: { type: Date, required: true },
    status:{type:String, default:"pending"},
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true }
})

const taskModel = mongoose.model("task", taskSchema);

module.exports = taskModel;
