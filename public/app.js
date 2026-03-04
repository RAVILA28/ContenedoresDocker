async function cargarTareas() {
  const res = await fetch('/api/tareas');
  const tareas = await res.json();
  const tbody = document.getElementById('tasks');
  tbody.innerHTML = '';
  tareas.forEach(t => {
    const tr = document.createElement('tr');
    if (t.completada) tr.classList.add('completada');

    tr.innerHTML = `
      <td><input type="checkbox" ${t.completada ? 'checked' : ''}
                 data-id="${t._id}"></td>
      <td>${t.titulo}</td>
      <td>${t.descripcion || ''}</td>
      <td>${t.fechaVencimiento
            ? new Date(t.fechaVencimiento).toLocaleDateString()
            : ''}</td>
      <td><button data-id="${t._id}" class="borrar">❌</button></td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById('taskForm').addEventListener('submit', async e => {
  e.preventDefault();
  const titulo = document.getElementById('titulo').value;
  const descripcion = document.getElementById('descripcion').value;
  const fechaVencimiento = document.getElementById('fechaVencimiento').value || null;
  await fetch('/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, descripcion, fechaVencimiento })
  });
  e.target.reset();
  cargarTareas();
});

document.getElementById('tasks').addEventListener('change', async e => {
  if (e.target.type === 'checkbox') {
    const id = e.target.dataset.id;
    await fetch(`/api/tareas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completada: e.target.checked })
    });
    cargarTareas();
  }
});

document.getElementById('tasks').addEventListener('click', async e => {
  if (e.target.classList.contains('borrar')) {
    const id = e.target.dataset.id;
    await fetch(`/api/tareas/${id}`, { method: 'DELETE' });
    cargarTareas();
  }
});

cargarTareas();