
let students = [
    {
        id: 101,
        name: "Rahul",
        age: 20,
        course: "JavaScript",
        marks: 78,

        displayDetails: function () {
            console.log("Student Name: " + this.name);
        }
    },

    {
        id: 102,
        name: "Priya",
        age: 19,
        course: "Web Development",
        marks: 85,

        displayDetails: function () {
            console.log("Student Name: " + this.name);
        }
    },

    {
        id: 103,
        name: "Amit",
        age: 21,
        course: "JavaScript",
        marks: 62,

        displayDetails: function () {
            console.log("Student Name: " + this.name);
        }
    }
];


// 1. Add Student

function addStudent(id, name, age, course, marks) {

    let exists = students.find(student => student.id === id);

    if (exists) {
        console.log("Student ID already exists!");
    } else {

        let newStudent = {
            id: id,
            name: name,
            age: age,
            course: course,
            marks: marks,

            displayDetails: function () {
                console.log("Student Name: " + this.name);
            }
        };

        students.push(newStudent);

        console.log("Student Added Successfully!");
    }
}


// 2. Update Student

function updateStudent(id, newName, newCourse, newMarks) {

    let student = students.find(student => student.id === id);

    if (student) {

        student.name = newName;
        student.course = newCourse;
        student.marks = newMarks;

        console.log("Student Updated Successfully!");

    } else {
        console.log("Student Not Found!");
    }
}


// 3. Delete Student

function deleteStudent(id) {

    let index = students.findIndex(student => student.id === id);

    if (index !== -1) {

        students.splice(index, 1);

        console.log("Student Deleted Successfully!");

    } else {
        console.log("Student Not Found!");
    }
}


// 4. Display All Students (for...of loop)

function displayStudents() {

    console.log("----- All Students -----");

    for (let student of students) {

        console.log(student);
    }
}


// 5. Display Object Details (for...in loop)

function displayStudentDetails(id) {

    let student = students.find(student => student.id === id);

    if (student) {

        console.log("----- Student Details -----");

        for (let key in student) {

            if (key !== "displayDetails") {
                console.log(key + " : " + student[key]);
            }
        }

    } else {
        console.log("Student Not Found!");
    }
}


// 6. Result Calculation

function checkResult() {

    console.log("----- Student Results -----");

    for (let student of students) {

        if (student.marks >= 35) {

            console.log(student.name + " : Pass");

        } else {

            console.log(student.name + " : Fail");
        }
    }
}


// 7. Find Topper

function findTopper() {

    if (students.length === 0) {
        console.log("No Students Available!");
        return;
    }

    let topper = students[0];

    for (let student of students) {

        if (student.marks > topper.marks) {

            topper = student;
        }
    }

    console.log("----- Topper -----");

    console.log("Name: " + topper.name);
    console.log("Marks: " + topper.marks);
}


// 8. this Keyword

function displayStudentName(id) {

    let student = students.find(student => student.id === id);

    if (student) {

        student.displayDetails();

    } else {

        console.log("Student Not Found!");
    }
}


// Function Calling

addStudent(104, "Sneh", 21, "Full Stack Development", 90);

updateStudent(101, "Rahul Sharma", "JavaScript", 88);

deleteStudent(103);

displayStudents();

displayStudentDetails(102);

checkResult();

findTopper();

displayStudentName(104);