import Todo from "../models/todo.js";

const createTodo = async (req, res) => {
    try {
        const {title, description} = req.body;

        if(!title || !description) {
            return res.status(400).json({success: false, message: "Title or description is required"})
        }

        const todo = new Todo({
            title,
            description
        })

        await todo.save();

        return res.status(201).json({success: true, message: "Todo created successfully", todo})



    }catch(error) {
        console.log(error);
        return res.status(500).json({success: false, message: "Internal Server Error"})
    }
}

const getAllTodos = async (req, res) => {
    try {
        const todo = await Todo.find({});

        if(!todo) {
            return res.status(404).json({success: false, message: "Todo not found"})
        }

        return res.status(200).json({success: true, message: "Todos fetched successfully", todo})

    } catch(error) {
        return res.status(500).json({success: false, message: "Internal Server Error"})
    }
}

const getTodo = async (req, res) => {
    try {
        const {id} = req.params;

        const todo = await Todo.findById(id);

        if(!todo) {
                return res.status(404).json({success: false, message: "Todo not found"})
            }

        return res.status(200).json({success: true, message: "Todo fetched successfully", todo})

    } catch(error) {
        console.log(error);
        return res.status(500).json({success: false, message: "Internal Server Error"})
    }
}

const updateTodo = async (req,res) => {
    try{
        const {id} = req.params;
        const {title, description, completed} = req.body;

        const updatedTodo = await Todo.findByIdAndUpdate(
            {_id: id},
            {title, description, completed},
            {new: true}
        );

        if(!updatedTodo) {
            return res.status(404).json({success: false, message: "Todo not found"})
        }

        return res.status(200).json({
            success: true,
            data: updatedTodo,
            message: "Todo updated successfully"
        })

    }catch(error) {
        console.log(error);
        return res.status(500).json({success: false, message: "Internal Server Error"})
    }
}

const deleteTodo = async (req,res) => {
    try {
    const {id} = req.params;
    const todo = await Todo.findByIdAndDelete(id);

    if(!todo) {
        return res.status(404).json({success: false, message: "Todo not found"})
    }

    return res.status(200).json({success: true, message: "Todo deleted successfully"});

    } catch(error) {
        console.log(error);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
}

export {createTodo, getAllTodos, getTodo, updateTodo, deleteTodo}
