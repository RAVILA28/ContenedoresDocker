const express = require('express');
const taskController = require('../controllers/taskController');

const router = express.Router();

// POST - Crear tarea
router.post('/', taskController.createTask);

// GET - Obtener todas las tareas
router.get('/', taskController.getAllTasks);

// GET - Obtener una tarea por ID
router.get('/:id', taskController.getTaskById);

// PUT - Actualizar tarea
router.put('/:id', taskController.updateTask);

// DELETE - Eliminar tarea
router.delete('/:id', taskController.deleteTask);

module.exports = router;