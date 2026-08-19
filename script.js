let student = []
let form = document.getElementById("studentform");
form.addEventListener("submit",function(event){
    event.preventDefault();
    let StudentName = document.getElementById("name").value;
    let AdmissionNumber = document.getElementById("AdmissionNumber").value;
    let course = document.getElementById("course").value;
    let Gender = document.getElementById("Gender").value;

    let student={
        StudentName:StudentName,
        AdmissionNumber:AdmissionNumber,
        course:course,
        Gender:Gender
    };

    student.push(student);

    alert("student added successfully!");
});

function displayStudents() {
    let tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    students.forEach(function(student, index) {
        tableBody.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.admissionNumber}</td>
                <td>${student.gender}</td>
                <td>${student.course}</td>
            </tr>
        `;
    });
}