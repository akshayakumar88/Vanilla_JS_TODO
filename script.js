let tasks = JSON.parse(localStorage.getItem("task_list")) || [];
const elmTaskListWrapper = document.getElementById('taskListWrapper');
let filtration = {
    filterName: '',
    isActive: false
};

// Save task into localStorage
function addTask() {
    localStorage.setItem("task_list", JSON.stringify(tasks));
}

// Generate task list into UI
function generateTaskList() {
    let filteredTaskCount = 0;
    let taskDone = 0;

    elmTaskListWrapper.innerHTML = '';

    const elmListWrapper = document.createElement('ol');

    // Adding 'filterationActivated' class during filteration
    if (filtration.isActive) {
        elmListWrapper.setAttribute('class', 'taskListContainer filterationActivated');
    } else {
        elmListWrapper.setAttribute('class', 'taskListContainer');
    }

    tasks.map((task, index) => {
        const listItem = document.createElement("li");

        // Iterate Task list array items during filteration
        switch (filtration.filterName) {
            case 'completed':
                if (task.isCompleted) {
                    listItem.setAttribute('class', 'success active');
                    taskDone++;
                    filteredTaskCount++;
                }
                break;
            case 'pending':
                if (!task.isCompleted) {
                    listItem.setAttribute('class', 'active');
                    filteredTaskCount++;
                }
                break;
            default:
                if (task.isCompleted) {
                    listItem.setAttribute('class', 'success');
                    taskDone++;
                }
                filteredTaskCount++;
        }

        // Generating List items with task content
        listItem.innerHTML = `
<p>${task.content}</p>
<span class='buttonWrapper d-flex'>
<button onclick="manageTask(${index}, 'complete')" class="successBtn ${task.isCompleted ? 'disabled' : ''}">Done</button>
<button onclick="manageTask(${index}, 'edit')" class="editBtn ${task.isCompleted ? 'disabled' : ''}">EDIT</button>
<button onclick="manageTask(${index}, 'delete')" class='deleteBtn'>DEL</button>
</span>
`;

        elmListWrapper.appendChild(listItem);
    })

    // Setting Filtration status6
    document.getElementById('total').textContent = filteredTaskCount;
    document.getElementById('completed').textContent = taskDone;
    document.getElementById('pending').textContent = filteredTaskCount - taskDone;

    // Appending generated list items into it's container
    elmTaskListWrapper.appendChild(elmListWrapper);

    // If no tasks available a default image will show.
    elmTaskListWrapper.setAttribute('class', filteredTaskCount < 1 ? 'noListAvailable' : '');
}

// Add Task button click event.
document.getElementById("btnAddTask").addEventListener('click', () => {
    let input = document.getElementById("inputAddTask");
    let trimInputVal = input.value.trim();
    input.value = '';
    input.focus();

    // Through an alert if task input is blank / null / undefined
    if (trimInputVal == '' || trimInputVal == null || trimInputVal == undefined) {
        return alert("Enter your task first");
    }

    tasks.push({ content: trimInputVal, isCompleted: false });

    addTask();
    generateTaskList();
});

// Toggle Filtration List
document.getElementById("btnFilter").addEventListener('click', () => {
    let ulFilter = document.querySelector('.ulFilter');
    if (ulFilter.checkVisibility())
        ulFilter.style.display = 'none';
    else
        ulFilter.style.display = 'block';
});

// Filtration functionalities
function filterTask(taskName) {
    document.querySelector('.ulFilter').style.display = 'none';

    filtration.filterName = taskName;
    filtration.isActive = taskName !== 'all' ? true : false;

    generateTaskList();
}

// Manage task (Mark as Success / Edit / Delete)
function manageTask(indx, taskEvent) {
    switch (taskEvent) {
        case 'complete':
            tasks[indx].isCompleted = true;
            break;
        case 'edit':
            let promptval = prompt("Please provide your task");
            if (promptval) tasks[indx].content = promptval;
            else return false;
            break;
        default:
            tasks = tasks.filter((item, index) => index != indx)
    }

    addTask();
    generateTaskList();
};

// Dark mode functionality
let switchModeBtn = document.querySelector('.switchMode');
switchModeBtn.addEventListener('click', () => {
    let bodyElm = document.querySelector('body');
    let isDarkMode = bodyElm.classList.contains('darkMode');
    if (isDarkMode) {
        bodyElm.classList.remove('darkMode')
    } else {
        bodyElm.classList.add('darkMode')
    }
})

generateTaskList();