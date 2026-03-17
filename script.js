document.addEventListener('DOMContentLoaded', function() {
const newTaskInput = document.getElementById('new-task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const todoList = document.getElementById('todo-list');

function addTask() {
    const taskText = newTaskInput.value.trim();

    if (taskText === '') {
        return;
    }

    const listItem = document.createElement('li');
    listItem.classList.add('todo-item');

    const taskSpan = document.createElement('span');
    taskSpan.classList.add('task-text');
    taskSpan.textContent = taskText;

    const completeBtn = document.createElement('button');
    completeBtn.classList.add('complete-btn');
    completeBtn.textContent = 'Complete';
    completeBtn.addEventListener('click', () => {
        listItem.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
        todoList.removeChild(listItem);
    });

    listItem.appendChild(taskSpan);
    listItem.appendChild(completeBtn);
    listItem.appendChild(deleteBtn);

    todoList.appendChild(listItem);

    newTaskInput.value = '';
}

addTaskBtn.addEventListener('click', addTask);

newTaskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});
});