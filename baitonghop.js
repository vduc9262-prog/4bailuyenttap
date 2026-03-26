let students = [  
    { id: 1734567890, name: "Nguyễn Văn A",   age: 20, class: "CNTT-12" },  
    { id: 1734567891, name: "Trần Thị B",     age: 21, class: "KTPM-11" },  
    { id: 1734567892, name: "Lê Văn C",       age: 19, class: "CNTT-12" },  
    { id: 1734567893, name: "Phạm Thị D",     age: 22, class: "MKT-10"  },  
    { id: 1734567894, name: "Hoàng Văn E",    age: 20, class: "CNTT-11" }
];

let idUpdate ;

const saveData = () => {
    localStorage.setItem("listStudent", JSON.stringify(students));
};

const getData = () => {
    const data = localStorage.getItem("listStudent");
    if (data) students = JSON.parse(data);
};
getData();

const tableBody = document.getElementById("table");

const handleRenderData = () => {
    tableBody.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.class}</td>
            <td>
                <button onclick="handleUpdate(${student.id})">Sửa</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
};

handleRenderData();

const buttonAddStudent = document.getElementById("btn_add");
const buttonUpdate = document.getElementById("btn_update");
const buttonCancel = document.getElementById("btn_cancel");

const studentNameElement = document.getElementById("student_name");
const studentAgeElement = document.getElementById("student_age");   
const studentClassElement = document.getElementById("student_class");

buttonAddStudent.addEventListener("click", () => {
    const name = studentNameElement.value.trim();
    const age = parseInt(studentAgeElement.value);
    const className = studentClassElement.value.trim();

    if (!name || isNaN(age) || !className) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    const newStudent = {
        id: Date.now(),
        name: name,
        age: age,
        class: className
    };

    students.push(newStudent);
    handleRenderData();
    saveData();

    studentNameElement.value = "";
    studentAgeElement.value = "";
    studentClassElement.value = "";
});

window.handleUpdate = (id) => {
    idUpdate = id;   

    const findStudent = students.find(student => student.id === id);
    if (!findStudent) return;

    studentNameElement.value = findStudent.name;
    studentAgeElement.value = findStudent.age;
    studentClassElement.value = findStudent.class;

    buttonUpdate.style.display = "inline-block";
    buttonCancel.style.display = "inline-block";
    buttonAddStudent.style.display = "none";
};

const handleUpdateData = () => {
    if (idUpdate === null) return;

    const index = students.findIndex(student => student.id === idUpdate);
    if (index === -1) return;

    students[index].name = studentNameElement.value.trim();
    students[index].age = parseInt(studentAgeElement.value);
    students[index].class = studentClassElement.value.trim();

    saveData();
    handleRenderData();

    studentNameElement.value = "";
    studentAgeElement.value = "";
    studentClassElement.value = "";


    buttonUpdate.style.display = "none";
    buttonCancel.style.display = "none";
    buttonAddStudent.style.display = "inline-block";
};

buttonUpdate.addEventListener("click", handleUpdateData);

let containerMain = document.getElementById("main");

let listStudent = () => {
    // Tạo 1 tờ giấy a4
    let html = ``
    // viết nội dung vào a4
    students.forEach((student) => {
        html += `
        <li>${student.name} (${student.age} - ${student.class}) </li> 
        `
    })
    // hiển thị nội dung vào nơi mong muốn 
    containerMain.innerHTML = html
}
listStudent();