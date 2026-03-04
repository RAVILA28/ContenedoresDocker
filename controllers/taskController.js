const Task = require('../models/Task');

// CREATE - Crear nueva tarea
exports.createTask = async (req, res) => {
  try {
    const { titulo, descripcion, fechaVencimiento } = req.body;

    if (!titulo) {
      return res.status(400).json({ error: 'El título es requerido' });
    }

    const newTask = new Task({
      titulo,
      descripcion,
      fechaVencimiento,
    });

    await newTask.save();
    res.status(201).json({ mensaje: 'Tarea creada', tarea: newTask });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ - Obtener todas las tareas
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ - Obtener una tarea por ID
exports.getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE - Actualizar una tarea
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, completada, fechaVencimiento } = req.body;

    const task = await Task.findByIdAndUpdate(
      id,
      { titulo, descripcion, completada, fechaVencimiento },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.status(200).json({ mensaje: 'Tarea actualizada', tarea: task });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE - Eliminar una tarea
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.status(200).json({ mensaje: 'Tarea eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};