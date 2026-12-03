
const form = document.getElementById('user-form');
const idInput = document.getElementById('user-id');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const list = document.getElementById('user-list');
const emptyMsg = document.getElementById('empty-msg');
const API = '/api/users';

let users = []
async function loadUsers() {
  const res = await fetch(API);
  users = await res.json();
  renderUsers();
}


async function createUser(name, email) {
  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email }),
  });
}



async function updateUser(id, name, email) {
  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email }),
  });
}



async function deleteUser(id) {
  if (!confirm('Delete this user?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  if (idInput.value === String(id)) resetForm(); 
  loadUsers();
}



function renderUsers() {
  list.innerHTML = ''; 

  users.forEach((user) => {
    const row = document.createElement('tr');

    const nameCell = document.createElement('td');
    nameCell.textContent = user.name; 

    const emailCell = document.createElement('td');
    emailCell.textContent = user.email;

    const actionsCell = document.createElement('td');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.addEventListener('click', () => startEdit(user));

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => deleteUser(user.id));

    actionsCell.append(editBtn, deleteBtn);
    row.append(nameCell, emailCell, actionsCell);
    list.appendChild(row);
  });

  emptyMsg.hidden = users.length > 0;
}



function startEdit(user) {
  idInput.value = user.id;
  nameInput.value = user.name;
  emailInput.value = user.email;
  submitBtn.textContent = 'Save';
  cancelBtn.hidden = false;
  nameInput.focus();
}

function resetForm() {
  form.reset();
  idInput.value = '';
  submitBtn.textContent = 'Add';
  cancelBtn.hidden = true;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault(); 

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  if (!name || !email) return;

  if (idInput.value) {
    await updateUser(idInput.value, name, email); 
  } else {
    await createUser(name, email); 
  }

  resetForm();
  loadUsers();
});

cancelBtn.addEventListener('click', resetForm);
loadUsers();
