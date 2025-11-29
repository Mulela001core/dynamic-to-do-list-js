document.addEventListener('DOMContentLoaded', () => {

    // Select DOM Elements:
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Array to hold tasks in memory
    let tasks = [];

    
    // Load tasks from Local Storage
   
    function loadTasks() {
        const storedTasks = localStorage.getItem('tasks');

        if (storedTasks) {
            tasks = JSON.parse(storedTasks); // Convert JSON → array
            tasks.forEach(task => {
                createTaskElement(task);
            });
        }
    }
   
    //Save tasks to Local Storage

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

        //Create Task Element in DOM
   
    function createTaskElement(taskText) {
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.classList.add('remove-btn');

        // Handle task removal
        removeButton.onclick = function () {
            taskList.removeChild(listItem);

            // Remove from tasks array
            tasks = tasks.filter(t => t !== taskText);

            // Save updated list
            saveTasks();
        };

        listItem.appendChild(removeButton);
        taskList.appendChild(listItem);
    }

    
    // Add New Task Function

    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // Add to DOM
        createTaskElement(taskText);

        // Add to tasks array
        tasks.push(taskText);

        // Save to Local Storage
        saveTasks();

        // Clear the task input
        taskInput.value = '';
    }

    -
    //Event Listeners
      addButton.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Load tasks when page starts
    loadTasks();

});

 
