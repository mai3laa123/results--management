class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  set name(value) {
    if (value.trim() === "") {
      throw new Error("يرجى إدخال اسم الطالب.");
    }
    this.#name = value.trim();
  }

  get name() {
    return this.#name;
  }

  #checkNumber(value, label) {
    if (value === "" || value === null || isNaN(Number(value))) {
      throw new Error(`يرجى ملء حقل ${label}.`);
    }
    const num = Number(value);
    if (num < 0 || num > 100) {
      throw new Error(`${label} يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  set grade1(value) {
    this.#grade1 = this.#checkNumber(value, "المادة الأولى");
  }

  set grade2(value) {
    this.#grade2 = this.#checkNumber(value, "المادة الثانية");
  }

  set grade3(value) {
    this.#grade3 = this.#checkNumber(value, "المادة الثالثة");
  }

  set attendance(value) {
    this.#attendance = this.#checkNumber(value, "نسبة الحضور");
  }

  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const studentsList = [];

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.onclick = function () {
  errorBox.classList.add("d-none");
  errorBox.innerHTML = "";

  try {
    const newStudent = new Student(
      studentName.value,
      grade1.value,
      grade2.value,
      grade3.value,
      attendance.value
    );

    studentsList.push(newStudent);
    studentsBox.innerHTML += `<p class="mb-1">${studentsList.length}. ${newStudent.name}</p>`;

    studentName.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    attendance.value = "";
  } catch (error) {
    errorBox.classList.remove("d-none");
    errorBox.innerHTML = error.message;
  }
};

mercyBtn.onclick = function () {
  const strugglingStudents = studentsList.filter(function (student) {
    const avg = student.getAverage();
    return avg >= 40 && avg < 50;
  });

  if (strugglingStudents.length === 0) {
    reportBox.innerHTML = `<p class="mb-0 text-muted">لا يوجد طلاب متعثرون (المتوسط بين 40 و 49).</p>`;
    return;
  }

  const updatedStudents = strugglingStudents.map(function (student) {
    return {
      name: student.name,
      newAvg: student.getAverage() + 5
    };
  });

  const sum = updatedStudents.reduce(function (total, item) {
    return total + item.newAvg;
  }, 0);

  const generalAvg = sum / updatedStudents.length;
  const names = updatedStudents.map(function (item) {
    return item.name;
  }).join("، ");

  reportBox.innerHTML = `
    <h5>التقرير النهائي للجنة الرأفة</h5>
    <p>عدد الطلاب المتعثرين: ${updatedStudents.length}</p>
    <p>أسماء الطلاب: ${names}</p>
    <p class="mb-0">المتوسط العام بعد التعديل: ${generalAvg.toFixed(2)}</p>
  `;
};
