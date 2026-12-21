
/* ==========================================
   STUDENT RECORD EXPLORER
   JavaScript Experiment Lab
========================================== */


/* ==========================================
   1. OBJECTS AND ARRAYS
========================================== */

// Each student is represented as an object.

const sampleStudents = [
    {
        id: 1,
        name: "Asha",
        subject: "Computer Science",
        mark: 92
    },
    {
        id: 2,
        name: "Ravi",
        subject: "Mathematics",
        mark: 84
    },
    {
        id: 3,
        name: "Priya",
        subject: "Physics",
        mark: 76
    },
    {
        id: 4,
        name: "Arun",
        subject: "Computer Science",
        mark: 65
    },
    {
        id: 5,
        name: "Meena",
        subject: "Chemistry",
        mark: 48
    }
];

// Main array containing student records.
let students = sampleStudents.map(student => ({ ...student }));


/* ==========================================
   2. DOM ELEMENTS
========================================== */

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const studentSubject = document.getElementById("studentSubject");
const studentMark = document.getElementById("studentMark");

const studentTable = document.getElementById("studentTable");

const totalStudents = document.getElementById("totalStudents");
const averageMark = document.getElementById("averageMark");
const highestMark = document.getElementById("highestMark");

const searchInput = document.getElementById("searchInput");
const recordCount = document.getElementById("recordCount");

const exportBtn = document.getElementById("exportBtn");
const importFile = document.getElementById("importFile");
const resetBtn = document.getElementById("resetBtn");

const message = document.getElementById("message");
const themeToggle = document.getElementById("themeToggle");


/* ==========================================
   3. FUNCTIONS - GRADE CALCULATION
========================================== */

// Returns a grade based on the student's mark.

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}

function getGradeClass(grade) {

    switch (grade) {
        case "A+": return "grade-a-plus";
        case "A": return "grade-a";
        case "B": return "grade-b";
        case "C": return "grade-c";
        case "D": return "grade-d";
        default: return "grade-low";
    }
}


/* ==========================================
   4. FUNCTIONS - SUMMARY CALCULATIONS
========================================== */

// Calculates average marks using reduce().

function calculateAverage() {

    if (students.length === 0) {
        return 0;
    }

    const total = students.reduce(
        (sum, student) => sum + student.mark,
        0
    );

    return (total / students.length).toFixed(2);
}


// Finds the highest mark using Math.max().

function findHighestMark() {

    if (students.length === 0) {
        return 0;
    }

    return Math.max(
        ...students.map(student => student.mark)
    );
}


/* ==========================================
   5. FUNCTIONS - DISPLAY RECORDS
========================================== */

function updateRecordCount(shownCount, totalCount) {

    if (!recordCount) {
        return;
    }

    recordCount.textContent = `Showing ${shownCount} of ${totalCount} records`;

}


function renderStudents(records = students) {

    // Clear the existing table.
    studentTable.innerHTML = "";

    updateRecordCount(records.length, students.length);

    // Display an empty message if no records exist.
    if (records.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No student records found.";
        cell.className = "empty-state";

        row.appendChild(cell);
        studentTable.appendChild(row);

        return;
    }

    // Loop through the student array.
    records.forEach(student => {

        const row = document.createElement("tr");
        const grade = getGrade(student.mark);

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            grade
        ];

        const cellClasses = [
            "col-id",
            "col-name",
            "col-subject",
            "col-mark",
            "col-grade"
        ];

        // Create table cells safely using textContent.
        values.forEach((value, index) => {

            const cell = document.createElement("td");
            cell.className = cellClasses[index];

            if (index === 4) {
                const badge = document.createElement("span");
                badge.className = `grade-badge ${getGradeClass(value)}`;
                badge.textContent = value;
                cell.appendChild(badge);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        // Create delete button.
        const actionCell = document.createElement("td");
        actionCell.className = "col-action";

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.setAttribute("aria-label", `Delete ${student.name} record`);

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);

    });

}


/* ==========================================
   6. FUNCTIONS - UPDATE STATISTICS
========================================== */

function updateStatistics() {

    totalStudents.textContent = students.length;

    averageMark.textContent = calculateAverage();

    highestMark.textContent = findHighestMark();

}


/* ==========================================
   7. FUNCTIONS - REFRESH APPLICATION
========================================== */

function refreshApplication() {

    renderStudents();
    updateStatistics();

}


/* ==========================================
   8. ADD STUDENT
========================================== */

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const subject = studentSubject.value.trim();
    const mark = Number(studentMark.value);

    // Validate inputs.
    if (!name || !subject || studentMark.value.trim() === "") {

        showMessage("Please fill in all fields.", true);
        return;
    }

    if (!Number.isFinite(mark) || mark < 0 || mark > 100) {

        showMessage("Mark must be between 0 and 100.", true);
        return;
    }

    // Generate a unique ID.
    const newId = students.length === 0
        ? 1
        : Math.max(...students.map(student => student.id)) + 1;

    // Create a new student object.
    const newStudent = {
        id: newId,
        name: name,
        subject: subject,
        mark: mark
    };

    // Add object to array using push().
    students.push(newStudent);

    // Refresh the application.
    refreshApplication();

    // Clear the form.
    studentForm.reset();

    showMessage("Student added successfully!");

});


/* ==========================================
   9. DELETE STUDENT
========================================== */

function deleteStudent(id) {

    // filter() removes the selected student.
    students = students.filter(
        student => student.id !== id
    );

    refreshApplication();

    showMessage("Student record deleted!");

}


/* ==========================================
   10. SEARCH STUDENTS
========================================== */

searchInput.addEventListener("input", function() {

    // trim() removes surrounding spaces.
    // toLowerCase() standardises the text.
    const searchText = searchInput.value.trim().toLowerCase();

    // filter() finds matching records.
    const filteredStudents = students.filter(student => {

        const name = student.name.toLowerCase();
        const subject = student.subject.toLowerCase();

        // includes() checks for matching text.
        return name.includes(searchText) ||
               subject.includes(searchText);

    });

    renderStudents(filteredStudents);

});


/* ==========================================
   11. EXPORT DATA AS JSON
========================================== */

exportBtn.addEventListener("click", function() {

    // Convert JavaScript objects into JSON text.
    const jsonText = JSON.stringify(students, null, 2);

    // Create downloadable file content.
    const blob = new Blob(
        [jsonText],
        { type: "application/json" }
    );

    // Generate temporary download URL.
    const url = URL.createObjectURL(blob);

    // Create download link.
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-records.json";

    link.click();

    // Release the temporary URL.
    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");

});


/* ==========================================
   12. VALIDATE IMPORTED DATA
========================================== */

function validateStudentData(data) {

    // Imported data must be an array.
    if (!Array.isArray(data)) {
        return {
            valid: false,
            message: "The JSON must be an array of student records."
        };
    }

    if (data.length > 10000) {
        return {
            valid: false,
            message: "The JSON array cannot contain more than 10,000 student records."
        };
    }

    const ids = new Set();

    for (let i = 0; i < data.length; i++) {

        const student = data[i];
        const recordNumber = i + 1;

        if (
            student === null ||
            typeof student !== "object" ||
            Array.isArray(student)
        ) {
            return {
                valid: false,
                message: `Record ${recordNumber} must be a student object.`
            };
        }

        if (!Number.isSafeInteger(student.id) || student.id <= 0) {
            return {
                valid: false,
                message: `Record ${recordNumber} must have a positive whole-number ID.`
            };
        }

        if (
            typeof student.name !== "string" ||
            student.name.trim().length === 0
        ) {
            return {
                valid: false,
                message: `Record ${recordNumber} has a missing or blank student name.`
            };
        }

        if (student.name.trim().length > 100) {
            return {
                valid: false,
                message: `Record ${recordNumber} has a student name longer than 100 characters.`
            };
        }

        if (
            typeof student.subject !== "string" ||
            student.subject.trim().length === 0
        ) {
            return {
                valid: false,
                message: `Record ${recordNumber} has a missing or blank subject.`
            };
        }

        if (student.subject.trim().length > 100) {
            return {
                valid: false,
                message: `Record ${recordNumber} has a subject longer than 100 characters.`
            };
        }

        if (
            typeof student.mark !== "number" ||
            !Number.isFinite(student.mark) ||
            student.mark < 0 ||
            student.mark > 100
        ) {
            return {
                valid: false,
                message: `Record ${recordNumber} has an invalid mark or a mark outside 0–100.`
            };
        }

        if (ids.has(student.id)) {
            return {
                valid: false,
                message: `Record ${recordNumber} has a duplicate student ID (${student.id}).`
            };
        }

        ids.add(student.id);

    }

    return { valid: true };

}


/* ==========================================
   13. IMPORT JSON FILE
========================================== */

importFile.addEventListener("change", async function() {

    const file = importFile.files[0];

    if (!file) {
        return;
    }

    try {

        if (
            !file.name.toLowerCase().endsWith(".json") ||
            file.size > 5 * 1024 * 1024
        ) {
            throw new Error("Please select a JSON file under 5 MB.");
        }

        // Read the selected file.
        const text = await file.text();

        // Convert JSON text into JavaScript objects.
        let importedStudents;
        try {
            importedStudents = JSON.parse(text);
        } catch {
            throw new Error("The file is not valid JSON.");
        }

        // Validate before updating existing records.
        const validation = validateStudentData(importedStudents);
        if (!validation.valid) {

            throw new Error(validation.message);

        }

        // Replace current records after successful validation.
        students = importedStudents.map(student => ({
            id: student.id,
            name: student.name.trim(),
            subject: student.subject.trim(),
            mark: student.mark
        }));

        refreshApplication();

        searchInput.value = "";

        showMessage("JSON file imported successfully!");

    } catch (error) {

        showMessage(error.message || "Unable to import JSON file.", true);

    } finally {

        // Allow the same file to be selected again.
        importFile.value = "";

    }

});


/* ==========================================
   14. RESET SAMPLE DATA
========================================== */

resetBtn.addEventListener("click", function() {

    const confirmReset = confirm(
        "Are you sure you want to reset all records to sample data?"
    );

    if (!confirmReset) {
        return;
    }

    students = sampleStudents.map(student => ({ ...student }));

    studentForm.reset();
    searchInput.value = "";

    refreshApplication();

    showMessage("Sample data restored successfully!");

});


/* ==========================================
   15. DISPLAY MESSAGES
========================================== */

function showMessage(text, isError = false) {

    message.textContent = text;

    message.className = isError
        ? "status-message is-error"
        : "status-message is-success";

}


/* ==========================================
   16. THEME TOGGLE (LIGHT / DARK MODE)
========================================== */

function getPreferredTheme() {

    try {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }
    } catch {
        // Ignore storage access errors.
    }

    return window.matchMedia &&
           window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function applyTheme(theme) {

    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);

    if (!themeToggle) {
        return;
    }

    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

    const label = themeToggle.querySelector(".theme-toggle-label");
    if (label) {
        label.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", function() {

        const currentTheme =
            document.documentElement.getAttribute("data-theme") === "dark"
                ? "dark"
                : "light";
        const nextTheme = currentTheme === "dark" ? "light" : "dark";

        applyTheme(nextTheme);

        try {
            localStorage.setItem("theme", nextTheme);
        } catch {
            // Ignore storage access errors.
        }
    });
}


/* ==========================================
   17. INITIALISE APPLICATION
========================================== */

// Apply saved or preferred theme and display sample records on load.

applyTheme(getPreferredTheme());
refreshApplication();
