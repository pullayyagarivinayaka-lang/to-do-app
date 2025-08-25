let tasks = [];
let editingTaskId = null;

function renderTasks() {
    const pendingList = document.getElementById('pending-tasks');
    const completedList = document.getElementById('completed-tasks');
    pendingList.innerHTML = '';
    completedList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        const infoDiv = document.createElement('div');
        infoDiv.className = 'task-info';
        const titleSpan = document.createElement('span');
        titleSpan.className = 'task-title';
        titleSpan.textContent = task.title;
        const dateSpan = document.createElement('span');
        dateSpan.className = 'task-date';
        dateSpan.textContent = task.completed ? `Completed: ${task.completedAt}` : `Added: ${task.addedAt}`;
        infoDiv.appendChild(titleSpan);
        infoDiv.appendChild(dateSpan);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'task-actions';

        if (!task.completed) {
            const completeBtn = document.createElement('button');
            completeBtn.textContent = 'Complete';
            completeBtn.className = 'complete';
            completeBtn.onclick = () => completeTask(task.id);
            actionsDiv.appendChild(completeBtn);
        }

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.className = 'edit';
        editBtn.onclick = () => editTask(task.id);
        actionsDiv.appendChild(editBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete';
        deleteBtn.onclick = () => deleteTask(task.id);
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(infoDiv);
        li.appendChild(actionsDiv);

        if (task.completed) {
            completedList.appendChild(li);
        } else {
            pendingList.appendChild(li);
        }
    });
}

function addTask(title) {
    const now = new Date();
    tasks.push({
        id: Date.now(),
        title,
        completed: false,
        addedAt: now.toLocaleString(),
        completedAt: null
    });
    renderTasks();
}

function completeTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task && !task.completed) {
        task.completed = true;
        task.completedAt = new Date().toLocaleString();
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        document.getElementById('task-input').value = task.title;
        editingTaskId = id;
    }
}

function updateTask(title) {
    const task = tasks.find(t => t.id === editingTaskId);
    if (task) {
        task.title = title;
        editingTaskId = null;
        renderTasks();
    }
}

document.getElementById('task-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = document.getElementById('task-input');
    const title = input.value.trim();
    if (!title) return;
    if (editingTaskId) {
        updateTask(title);
    } else {
        addTask(title);
    }
    input.value = '';
});

renderTasks();
