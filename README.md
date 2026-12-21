# Student Record Explorer

A browser-based student record management application developed as part of the JavaScript Experiment Lab.

**Live Demo:** https://harshad-codes.github.io/javascript-experiment-lab/  
**Repository:** https://github.com/harshad-codes/javascript-experiment-lab  
**Portfolio:** https://harshad-codes.github.io/

## Project Overview

Student Record Explorer demonstrates the practical implementation of JavaScript functions, arrays, strings, objects and file handling through a simple student-record management system.

Users can add, search and delete student records, calculate academic statistics, and import or export records using JSON files.

## Features

- **Add Student Records:** Enter student name, subject and marks.
- **Grade Calculation:** Automatically calculate grades based on marks.
- **Search Records:** Search students by name or subject.
- **Delete Records:** Remove individual student records.
- **Summary Statistics:** Display total students, average marks and highest marks.
- **JSON Export:** Download student records as a JSON file.
- **JSON Import:** Import previously exported records with data validation.
- **Reset Data:** Restore the original sample student records.
- **Responsive Interface:** Access the application on desktop and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- JSON
- Browser File API
- GitHub Pages

## Project Structure

```text
javascript-experiment-lab/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## JavaScript Concepts Demonstrated

### 1. Functions
Reusable functions are implemented for:
- Grade calculation
- Average mark calculation
- Finding the highest mark
- Rendering student records
- Updating statistics
- Deleting records

### 2. Arrays
Student records are stored and manipulated using:
- `push()`
- `forEach()`
- `filter()`
- `map()`
- `reduce()`

### 3. Strings
String methods are used for searching and processing:
- `trim()`
- `toLowerCase()`
- `includes()`

### 4. Objects
Each student is represented as a JavaScript object containing:
- Student ID
- Student name
- Subject
- Mark

### 5. File Handling
Browser file APIs and JSON methods are used for:
- Reading uploaded files using `file.text()`
- Converting data using `JSON.parse()`
- Exporting data using `JSON.stringify()`
- Generating downloadable files using `Blob`

Imported records are validated before being added to the application.

## How to Run Locally

1. Clone or download this standalone repository.
2. Open `index.html` in a modern web browser.

No installation, server, database, Node.js, or external library is required.

## Data Management

The application initially loads sample student records.

Users can export their current records as a JSON file and import that file later.

**Note:** Records are maintained in browser memory during the current session. Refreshing the page restores the original sample data.

## Deployment

This repository is published through GitHub Pages from the `main` branch and `/(root)`.

Live Site: https://harshad-codes.github.io/javascript-experiment-lab/  
Repository: https://github.com/harshad-codes/javascript-experiment-lab

## Future Enhancements

- Edit existing student records.
- Sort records by marks or student name.
- Calculate subject-wise averages.
- Export records as CSV.
- Implement browser localStorage for persistent data.

## Conclusion

The Student Record Explorer demonstrates the practical application of fundamental JavaScript concepts through a functional browser-based application. It provides hands-on experience with data manipulation, DOM interaction, JSON processing and browser file handling.

---

**Project:** JavaScript Experiment Lab  
**Application:** Student Record Explorer  
**Developer:** Harshadraam Dhayalan
