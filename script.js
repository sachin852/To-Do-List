document.addEventListener('DOMContentLoaded', () => {
    const newTaskInput = document.getElementById('new-task');
    const addButton = document.getElementById('add-button');
    const taskList = document.getElementById('task-list');

    // Load tasks from local storage on page load
    loadTasks();

    addButton.addEventListener('click', () => {
        const taskText = newTaskInput.value.trim();
        if (taskText !== '') {
            addTask(taskText);
            newTaskInput.value = '';
            saveTasks();
        }
    });

    function addTask(taskText, completed = false) {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = taskText;
        if (completed) {
            span.classList.add('completed');
        }

        const doneButton = document.createElement('button');
        doneButton.innerHTML = completed ? '&#10003;' : 'Done';
        doneButton.classList.add('done');
        doneButton.addEventListener('click', () => {
            span.classList.toggle('completed');
            doneButton.innerHTML = span.classList.contains('completed') ? '&#10003;' : 'Done';
            saveTasks();
        });

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete');
        deleteButton.addEventListener('click', () => {
            li.remove();
            saveTasks();
        });

        li.appendChild(span);
        li.appendChild(doneButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    }

    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li').forEach(li => {
            const taskText = li.querySelector('span').textContent;
            const completed = li.querySelector('span').classList.contains('completed');
            tasks.push({ text: taskText, completed });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => addTask(task.text, task.completed));
    }
});
