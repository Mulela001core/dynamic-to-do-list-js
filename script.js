 // Setup Event Listener for Page Load:
    document.addEventListener('DOMContentLoaded', () => {

// Select DOM Elements:
const addButton = document.getElementById('add-task-btn');
const taskInput = document.getElementById('task-input');
 const taskList = document.getElementById('task-list');

            // Create the addTask Function:
            function addTask() {
                const taskText = taskInput.value.trim();

                if (taskText === "") {
                    alert("Please enter a task.");
                    return;
                }

                 // Task Creation and Removal:
                const listItem = document.createElement('li');
                listItem.textContent = taskText;

                const removeButton = document.createElement('button');
                removeButton.textContent = "Remove";
                // Add the class using classList.add() as 
                removeButton.classList.add('remove-btn');

                removeButton.onclick = function() {
                    taskList.removeChild(listItem);
                };

                listItem.appendChild(removeButton);
                taskList.appendChild(listItem);


                // Clear the task input field:
                taskInput.value = '';
            }

            // Attach Event Listeners:
            addButton.addEventListener('click', addTask);

            taskInput.addEventListener('keypress', (event) => {
                if (event.key === 'Enter') {
                    addTask();
                }
            });
        });
