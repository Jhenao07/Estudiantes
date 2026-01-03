import express from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());


app.get('/estudiantes', (req, res) => {
  db.query("SELECT * FROM estudiante", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

// CREAR estudiante
app.post('/estudiantes', (req, res) => {
  db.query("INSERT INTO estudiante SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);

    const nuevo = {
      id_estudiante: result.insertId,
      ...req.body
    };

    res.json(nuevo);
  });
});


// ACTUALIZAR estudiante
app.put('/estudiantes/:id', (req, res) => {
  db.query(
    "UPDATE estudiante SET ? WHERE id_estudiante = ?",
    [req.body, req.params.id],
    () => res.json({ msg: 'Estudiante actualizado' })
  );
});

// ELIMINAR estudiante
app.delete('/estudiantes/:id', (req, res) => {
  db.query(
    "DELETE FROM estudiante WHERE id_estudiante = ?",
    req.params.id,
    () => res.json({ msg: 'Estudiante eliminado' })
  );
});

/* ====== FIN PASO 8 ====== */

app.listen(3000, () => {
  console.log("Servidor activo en puerto 3000");
});
