

// 1. HTML ELEMENTS SELECT KARNA


const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const totalCount = document.getElementById("totalCount");

const pendingCount = document.getElementById("pendingCount");

const completedCount = document.getElementById("completedCount");

const clearCompleted = document.getElementById("clearCompleted");

const clearAll = document.getElementById("clearAll");



// 2. LOCAL STORAGE SE TASKS LOAD KARNA

// or STRING ki form se change karke OBJECT  m badalne ke liye use kya jata hai 

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];



// 3. PAGE LOAD HOTE HI TASKS DISPLAY


displayTasks();



// 4. ADD BUTTON PAR CLICK


addBtn.addEventListener("click", addTask);



// 5. ENTER PRESS KARNE PAR TASK ADD


taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});



// 6. ADD TASK FUNCTION


function addTask() {

    const text = taskInput.value.trim();


    // Empty task check

    if (text === "") {

        alert("Please enter a task!");

        return;
    }


    // New task object

    const newTask = {

        id: Date.now(),

        text: text,

        completed: false

    };


    // Task ko array mein add karna

    tasks.push(newTask);


    // LocalStorage mein save karna

    saveTasks();


    // Screen par display karna

    displayTasks();


    // Input clear karna

    taskInput.value = "";

    taskInput.focus();
}



// 7. DISPLAY TASKS


function displayTasks() {

    taskList.innerHTML = "";


    // Search value

    const searchText =
        searchInput.value.toLowerCase();


    // Tasks filter karna

    const filteredTasks = tasks.filter(function(task) {

        return task.text
            .toLowerCase()
            .includes(searchText);

    });


    // Har task ko screen par show karna

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.classList.add("task");


        // Agar task completed hai

        if (task.completed) {

            li.classList.add("completed");

        }


        // Checkbox

        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.classList.add("task-checkbox");

        checkbox.checked = task.completed;


        // Checkbox change

        checkbox.addEventListener("change", function() {

            toggleTask(task.id);

        });


        // Task text

        const span =
            document.createElement("span");

        span.textContent = task.text;

        span.classList.add("task-text");


        // Edit button

        const editBtn =
            document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.classList.add("edit-btn");


        editBtn.addEventListener("click", function() {

            editTask(task.id);

        });


        // Delete button

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.classList.add("delete-btn");


        deleteBtn.addEventListener("click", function() {

            deleteTask(task.id);

        });


        // Elements ko LI mein add karna

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(editBtn);

        li.appendChild(deleteBtn);


        // LI ko UL mein add karna

        taskList.appendChild(li);

    });


    updateStats();

}



// 8. COMPLETE / UNCOMPLETE TASK


function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });


    saveTasks();

    displayTasks();
}



// 9. DELETE TASK


function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });


    saveTasks();

    displayTasks();
}



// 10. EDIT TASK


function editTask(id) {

    const task = tasks.find(function(task) {

        return task.id === id;

    });


    const newText = prompt(
        "Edit your task:",
        task.text
    );


    if (newText === null) {

        return;
    }


    const updatedText = newText.trim();


    if (updatedText === "") {

        alert("Task cannot be empty!");

        return;
    }


    task.text = updatedText;


    saveTasks();

    displayTasks();
}



// 11. SEARCH TASK


searchInput.addEventListener("input", function() {

    displayTasks();

});



// 12. UPDATE COUNTERS


function updateStats() {

    const total = tasks.length;


    const completed =
        tasks.filter(function(task) {

            return task.completed;

        }).length;


    const pending = total - completed;


    totalCount.textContent = total;

    completedCount.textContent = completed;

    pendingCount.textContent = pending;
}



// 13. CLEAR COMPLETED TASKS


clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(function(task) {

        return !task.completed;

    });


    saveTasks();

    displayTasks();
});



// 14. CLEAR ALL TASKS


clearAll.addEventListener("click", function() {

    if (tasks.length === 0) {

        return;
    }


    const confirmDelete =
        confirm("Are you sure you want to delete all tasks?");


    if (confirmDelete) {

        tasks = [];

        saveTasks();

        displayTasks();

    }

});



// 15. LOCAL STORAGE MEIN SAVE


function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

