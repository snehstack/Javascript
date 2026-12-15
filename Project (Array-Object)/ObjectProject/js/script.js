let students = [
    {
        id: 101,
        name: "Jay",
        age: 20,
        course: "JavaScript",
        marks: 88,

        studentsDetails: function () {
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br><br>`);
        }
    },

    {
        id: 102,
        name: "Dinesh",
        age: 18,
        course: "Web Devlopment",
        marks: 65,

        studentsDetails: function () {
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br> <br>`);
        }
    },

    {
        id: 103,
        name: "Sudhir",
        age: 28,
        course: "Software Development",
        marks: 69,

        studentsDetails: function () {
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br><br>`);
        }
    }
];

// 1. Add Student 

function addStudent(id, name, age, course, marks) {

    //  Check Duplicate ID

    for (let student of students) {
        if (student.id === id) {
            document.write(`Duplicate ID`);
            return;
        }
    }

    let newStudent = {
        id: id,
        name: name,
        age: age,
        course: course,
        marks: marks,

        studentsDetails: function () {
            document.write(`<br> Student ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : ${this.id} <br>`);
            document.write(`Student Name &nbsp;&nbsp;&nbsp;: ${this.name} <br>`);
            document.write(`Student Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${this.age} <br>`);
            document.write(`Student Course &nbsp;: ${this.course} <br>`);
            document.write(`Student Marks &nbsp;&nbsp;: ${this.marks} <br><br>`);
        }

    };

    students.push(newStudent);

    document.write(`<br> Student Added Successfully! <br>`);
}

// 2. UPDATE STUDENT

function updateStudent(id, name, course, marks) {
    for (let student of students) {
        if (student.id === id) {
            student.name = name;
            student.course = course;
            student.marks = marks;

            document.write(`<br> Student Updated Successfully! <br>`);
            return;
        }
    }

    document.write(`<br> Student Not Found! <br>`);

}


// 3. DELETE STUDENT

function deleteStudent(id) {

    for (let i = 0; i < students.length; i++) {

        if (students[i].id === id) {

            students.splice(i, 1);

            document.write(`<br> Student Deleted Successfully! <br>`);
            return;
        }

    }
    document.write("<br> Student Not Found! <br>");
}

// 4. Display Stdents

function studentsDetails() {

    document.write(`<br> ALL STUDENTS DETAILS <br>`);

    for (let student of students) {
        document.write(`------------------------ <br>`);
        document.write(`ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:  ${student.id} <br>`);
        document.write(`Name &nbsp;&nbsp;&nbsp;: ${student.name} <br>`);
        document.write(`Age&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${student.age} <br>`);
        document.write(`Course &nbsp;: ${student.course} <br>`);
        document.write(`Marks &nbsp;&nbsp: ${student.marks} <br>`);

    }
}

// 5. DISPLAY OBJECT DETAILS

function displayObjectDetails(id) {

    document.write(`<br> STUDENT OBJECT DETAILS <br>`);
    document.write(`------------------------ <br>`);

    for (let index in students) {
        if (students[index].id === id) {
            students[index].studentsDetails();
            return;

        }
    }
    document.write("Student Not Found!");
}

// 6. RESULT CALCULATION

function calculateResult() {

    document.write(`<br> STUDENT RESULTS <br>`);
    document.write(`------------------------ <br>`);

    for (let student of students) {

        if (student.marks >= 35) {

            document.write(`${student.name} : Pass <br>`);

        } else {

            document.write(`${student.name} : Fail <br>`);

        }
    }
}

// 7. Find Topper
function findTopper() {

    let topper = students[0];

    for (let student of students) {

        if (student.marks > topper.marks) {
            topper = student;
        }
    }

    document.write(`<br> STUDENT TOPPER <br>`);
    document.write(`------------------------ <br>`);

    document.write(`ID &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${topper.id} <br>`);
    document.write(`Name &nbsp;&nbsp;&nbsp;: ${topper.name} <br>`);
    document.write(`Age &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${topper.age} <br>`);
    document.write(`Course &nbsp;: ${topper.course} <br>`);
    document.write(`Marks &nbsp;&nbsp;: ${topper.marks} <br>`);

}

// 8. THIS KEYWORD
// Calling Method Inside Student Object

function showStudentDetails(id) {
    for (let student of students) {

        if (students.id === id) {

            student.studentsDetails();
            return;
        }
    }
}

// document.write(students);

document.write("===== STUDENT MANAGEMENT SYSTEM ===== <br>");

// Display All Students
studentsDetails();

// Add New Student
addStudent(104, "Sneh", 23, "Programmer", 90);

// Display All updated Students
studentsDetails();

// Update Student
updateStudent(101, "Rahul Kumar", "JavaScript", 88);

// Display All updated Students
studentsDetails();

// Delete Student
deleteStudent(101);

// Display All updated Students
studentsDetails();

// DISPLAY OBJECT DETAILS
displayObjectDetails(103);

// Calculate Pass / Fail
calculateResult();

// Find Topper
findTopper();

// Display All updated Students
studentsDetails();

// Show Details Using this Keyword
showStudentDetails(101);
