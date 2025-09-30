
const taskModel = require("../Models/task.model");


const addTask = async (req, res) => {
    const payload = req.body;

    try {
        const data = new taskModel(payload)
        await data.save();
        res.send({ success: true, msg: "data added successfully", data: data })
        console.log("Data added successfully")
        console.log(payload)
        console.log(data)
    } catch (error) {
        console.log(error)
        res.send({ success: false, msg: error.message })
    }

}

const taskList = async (req, res) => {
    try {
        // Get userId from either req.userId (set directly in middleware) or req.body.userId
        const userId = req.userId || req.body.userId;
        
        if (!userId) {
            return res.status(401).send({ success: false, msg: "User not authenticated" });
        }
        
        // Pagination parameters
        const page = parseInt(req.query.page) || 1; // Default to page 1
        const limit = parseInt(req.query.limit) || 5; // Default to 5 items per page
        const skip = (page - 1) * limit;
        
        // Get total count for pagination info
        const totalTasks = await taskModel.countDocuments({ userId: userId });
        const totalPages = Math.ceil(totalTasks / limit);
        
        // Get paginated data
        const data = await taskModel.find({ userId: userId })
            .sort({ date: -1 }) // Sort by date descending (newest first)
            .skip(skip)
            .limit(limit);
            
        res.send({ 
            success: true, 
            data: data,
            pagination: {
                totalTasks,
                totalPages,
                currentPage: page,
                limit
            }
        });
        console.log(`Data fetched for user: ${userId}, page: ${page}, limit: ${limit}`);
    } catch (error) {
        console.log(error)
        res.send({ success: false, msg: error.message })
    }
}

const singleTask = async (req, res) => {
    try {
        const id = req.body;

        const data = await taskModel.find(id)
        res.send({ success: true, data })
        console.log(id)

    } catch (error) {
        console.log(error)
        res.send({ success: false, msg: error.message })
    }
}

const dltTask = async (req, res) => {
    try {
        const _id = req.body;
        const dltTask = await taskModel.findByIdAndDelete(_id)

        if (!dltTask) {
            return res.status(404).send({ msg: "Id not found" });
        }
        res.send({success:true, msg: "Data deleted successfully" });
    } catch (error) {
        res.status(500).send({ msg: error.message });
    }
}

const editTask = async (req, res) => {
  try {
    const { id, ...updatedData } = req.body;

    const updatedTask = await taskModel.findByIdAndUpdate(
      id,
      updatedData,
    //   { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).send({ success: false, msg: "Task not found" });
    }

    console.log("Updated Data:", updatedTask);
    res.send({ success: true, msg: "Data updated successfully", task: updatedTask });
  } catch (error) {
    console.log(error);
    res.status(500).send({ success: false, msg: error.message });
  }
};


module.exports = { addTask, taskList, singleTask, dltTask, editTask }