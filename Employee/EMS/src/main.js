(async function () {
  const data = await fetch("./src/data.json");
  const res = await data.json();

  let employees = res;
  let selectedEmployeeId = employees[0].id;
  let selectedEmployee = employees[0];

  const employeeList = document.querySelector(".employee__names--list");
  const employeeInfo = document.querySelector(".employee__single--info");

  //Add Employee logic
  const addEmployeeForm = document.querySelector(".addEmployee__create");
  const addEmployeeModal = document.querySelector(".addEmployee");
  const createEmployee = document.querySelector(".createEmployee");

  createEmployee.addEventListener("click", () => {
    addEmployeeModal.style.display = "flex";
  });

  addEmployeeModal.addEventListener("click", (e) => {
    if (e.target.className === "addEmployee") {
      addEmployeeModal.style.display = "none";
    }
  });

  addEmployeeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(addEmployeeForm);
    const values = [...formData.entries()];
    let empdata = {};
    values.forEach((val) => {
      empdata[val[0]] = val[1];
    });

    empdata.id = employees[employees.length - 1].id + 1;
    employees.push(empdata);
   renderEmployees();
    addEmployeeForm.reset();
    addEmployeeModal.style.display = "none";
  });

  employeeList.addEventListener("click", (e) => {
    if (e.target.tagName === "SPAN" && selectedEmployeeId !== e.target.id) {
      selectedEmployeeId = e.target.id;
      renderEmployees();
      renderSingleEmployee();
    }

    if (e.target.tagName === "I") {
      const empId = e.target.parentElement.id;
      employees = employees.filter((emp) => emp.id !== parseInt(empId, 10));
      if (selectedEmployeeId === empId) {
        selectedEmployeeId = employees[0]?.id || null;
        selectedEmployee = employees[0] || null;
        renderSingleEmployee();
      }
      renderEmployees();
    }
  });

  const renderEmployees = () => {
    employeeList.innerHTML = "";
    employees.forEach((emp) => {
      const employee = document.createElement("span");
      employee.classList.add("employee__name--item");
      if (parseInt(selectedEmployeeId, 10) === emp.id) {
        employee.classList.add("selected");
        selectedEmployee = emp;
      }
      employee.setAttribute("id", emp.id);
      employee.innerHTML = `${emp.firstName} ${emp.lastName} <i class="fa-solid fa-xmark"></i>`;
      employeeList.append(employee);
    });
  };

  const renderSingleEmployee = () => {
    employeeInfo.innerHTML = `
    <img src = "${selectedEmployee.imageUrl}"/>
    <span class="employee__single--heading">${selectedEmployee.firstName} ${selectedEmployee.lastName}</span>
    <span>${selectedEmployee.position}</span>
    <span>${selectedEmployee.email}</span>
    <span>${selectedEmployee.phone}</span>
    <span>${selectedEmployee.address}</span>
    <span>Salary: $${selectedEmployee.salary}</span>
    <span>Hire Date: ${selectedEmployee.hireDate}</span>
    `;
  };

  if (selectedEmployee) {
    renderSingleEmployee();
  }
  renderEmployees();
})();

//This is a Immediately Invoked Function Expression (IIFE) that runs an asynchronous function as soon as it is defined.
//It is often used to create a new scope and avoid polluting the global namespace with variables and functions.
//Variables declared inside the IIFE are scoped to that function and cannot be accessed from the outside.
//json() method is used to convert the response data which is in JSON format into a JavaScript object.
