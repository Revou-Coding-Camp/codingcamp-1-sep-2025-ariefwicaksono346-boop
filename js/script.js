const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const deleteAllBtn = document.getElementById('delete-all-btn');
const filterBtn = document.getElementById('filter-btn');

function renderEmptyMessage() {
  if (todoList.children.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
  }
}

function addTask() {
  const task = taskInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert('Please fill in all fields!');
    return;
  }

  if (todoList.querySelector('.empty')) {
    todoList.innerHTML = '';
  }

  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="task-name">${task}</td>
    <td>${date}</td>
    <td><span class="status">Pending</span></td>
    <td>
      <button class="done-btn">Done</button>
      <button class="delete-btn">Delete</button>
    </td>
  `;
  todoList.appendChild(tr);

  // DONE Button
  tr.querySelector('.done-btn').addEventListener('click', () => {
    tr.querySelector('.status').textContent = 'Done';
    tr.querySelector('.status').style.color = '#22c55e';
  });

  // DELETE Button
  tr.querySelector('.delete-btn').addEventListener('click', () => {
    tr.remove();
    renderEmptyMessage();
  });

  taskInput.value = '';
  dateInput.value = '';
}

// Add Task
addBtn.addEventListener('click', (e) => {
  e.preventDefault(); // 🔥 Stop form submit
  addTask();
});

// Delete All
deleteAllBtn.addEventListener('click', () => {
  todoList.innerHTML = '';
  renderEmptyMessage();
});

// Filter
filterBtn.addEventListener('click', () => {
  const keyword = prompt('Enter keyword to filter tasks:');
  const rows = todoList.querySelectorAll('tr');

  if (keyword === null) return; // Cancel filter

  rows.forEach(row => {
    const taskText = row.querySelector('.task-name')?.textContent.toLowerCase();
    if (taskText && !taskText.includes(keyword.toLowerCase())) {
      row.style.display = 'none';
    } else {
      row.style.display = '';
    }
  });
});

// Initial message
renderEmptyMessage();
