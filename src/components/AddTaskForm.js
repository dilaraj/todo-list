const modalContainer = document.querySelector('.modal-container')

export const AddTaskForm = () => {
    modalContainer.innerHTML = `
        <dialog id="mymodal">
            <div class="modal-header">
                <span>Create a new task</span>
                <span class="close-modal">&times;</span>
            </div>
            <div class="line"></div>
            <form>
                <label for="task-title">Task title</label>
                <input type="text" id="task-title" name="task-title" placeholder="What needs to get done?">

                <label for="description">Description</label>
                <textarea id="description" name="description" rows="4" cols="50" placeholder="Add some details..."></textarea>

                <label for="project">Project</label>
                <select name="projects" id="projects">
                    <option value="default">Select a project</option>
                    <option value="all-tasks">All</option>
                </select>

                <label for="task-date">Due date</label>
                <input id="task-date" name="task-date" type="text" placeholder="Select a date"  onfocus="(this.type='date')" onblur="if(!this.value)this.type='text'">

                <input type="submit" value="Create task">
            </form>
        </dialog>
    `

    const modal = document.querySelector("#mymodal");
    const closeModal = document.querySelector(".close-modal")
    modal.showModal();

    closeModal.addEventListener('click', () => {
        modal.close();
        modal.style.display = 'none';``
    })
}

