const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const prisma = new PrismaClient();
const app = express();
const PORT = 3000;

// Middleware para que Express pueda interpretar JSON en el cuerpo de las peticiones
app.use(express.json());
app.use(cors());

// ----------------------
// Aquí irán tus endpoints
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching tasks' });
  }
});
app.post('/tasks', async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : undefined,
      },
    });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Error creating task' });
  }
});
app.put('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, dueDate } = req.body;
    const updatedTask = await prisma.task.update({
      where: {
        id: parseInt(id)
      },
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : undefined,
        updatedAt: new Date()
      },
    });
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Error updating task' });
  }
});
app.delete('/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await prisma.task.delete({
      where: {
        id: parseInt(id)
      },
    });
    res.json(deletedTask);
  } catch (error) {
    res.status(500).json({ error: 'Error deleting task' });
  }
});
// ----------------------

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});