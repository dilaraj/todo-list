const addTaskBtn = document.querySelector(".add-todo");

import { AddTaskForm } from './components/AddTaskForm.js';

addTaskBtn.addEventListener('click', () => {
    AddTaskForm();
})

AddTaskForm();