let students = JSON.parse(localStorage.getItem("students")) || [];

// Save data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Add student
function addStudent() {
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    if (id === "" || name === "" || marks === "") {
        alert("Fill all fields!");
        return;
    }

    students.push({ id, name, marks: Number(marks) });
    saveData();
    displayStudents();
}

// Display students
function displayStudents() {
    let search = document.getElementById("search").value.toLowerCase();
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(search)
    );

    filtered.forEach((s, index) => {
        let row = `
        <tr>
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.marks}</td>
            <td>
                <div class="progress">
                    <div class="progress-bar" style="width:${s.marks}%"></div>
                </div>
            </td>
            <td>
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

// Edit student
function editStudent(index) {
    let s = students[index];
    document.getElementById("id").value = s.id;
    document.getElementById("name").value = s.name;
    document.getElementById("marks").value = s.marks;

    students.splice(index, 1);
    saveData();
    displayStudents();
}

// Delete student
function deleteStudent(index) {
    students.splice(index, 1);
    saveData();
    displayStudents();
}

// Load data
displayStudents();
function calculateAverage() {
    if (students.length === 0) {
        document.getElementById("avgResult").innerText = "No students available!";
        return;
    }

    let total = 0;
    students.forEach(s => {
        total += s.marks;
    });

    let avg = total / students.length;
    document.getElementById("avgResult").innerText = "Average Marks: " + avg.toFixed(2);
}
function showCategories() {
    if (students.length === 0) {
        document.getElementById("categoryResult").innerHTML = "No students available!";
        return;
    }
}function findTopper() {
    let result = document.getElementById("topperResult");

    if (!students || students.length === 0) {
        result.innerText = "No students available!";
        return;
    }

    let topper = students[0];

    for (let i = 1; i < students.length; i++) {
        if (parseFloat(students[i].marks) > parseFloat(topper.marks)) {
            topper = students[i];
        }
    }

    result.innerText = "Topper: " + topper.name + " (" + topper.marks + " marks)";
}