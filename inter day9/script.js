
const employeeForm = document.getElementById("employeeForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const salaryInput = document.getElementById("salary");

const message = document.getElementById("message");
const employeeList = document.getElementById("employeeList");

const totalEmployees = document.getElementById("totalEmployees");
const averageSalary = document.getElementById("averageSalary");
const highestSalary = document.getElementById("highestSalary");

// Store all employees inside an array
let employees = [];

// Form submission event
employeeForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Read form values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const department = departmentInput.value;
    const salary = Number(salaryInput.value);

    // Validation
    if (name === "") {
        showMessage("Please enter employee name.", "error");
        nameInput.focus();
        return;
    }

    if (email === "") {
        showMessage("Please enter employee email.", "error");
        emailInput.focus();
        return;
    }

    if (!emailInput.validity.valid) {
        showMessage("Please enter a valid email address.", "error");
        emailInput.focus();
        return;
    }

    if (department === "") {
        showMessage("Please select a department.", "error");
        departmentInput.focus();
        return;
    }

    if (salaryInput.value.trim() === "" ||
        !Number.isFinite(salary) ||
        salary <= 0) {

        showMessage("Salary must be greater than 0.", "error");
        salaryInput.focus();
        return;
    }

    // Create employee object
    const employee = {
        id: Date.now() + Math.random(),
        name: name,
        email: email,
        department: department,
        salary: salary
    };

    // Store employee inside array
    employees.push(employee);

    // Update employee list and statistics
    displayEmployees();
    updateStatistics();

    // Show success message
    showMessage("Employee registered successfully!", "success");

    // Reset form
    employeeForm.reset();
});

// Display all employees
function displayEmployees() {

    // Clear previous employee cards
    employeeList.innerHTML = "";

    // Show message when no employees exist
    if (employees.length === 0) {
        employeeList.textContent = "No employees registered yet.";
        return;
    }

    // Generate employee cards using forEach
    employees.forEach(function (employee) {

        const card = document.createElement("div");
        card.className = "employee-card";

        const heading = document.createElement("h3");
        heading.textContent = employee.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + employee.email;

        const department = document.createElement("p");
        department.textContent = "Department: " + employee.department;

        const salary = document.createElement("p");
        salary.textContent =
            "Salary: " + employee.salary.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            });

        // Create delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        // Delete employee when clicked
        deleteButton.addEventListener("click", function () {

            employees = employees.filter(function (item) {
                return item.id !== employee.id;
            });

            // Refresh employee list and statistics
            displayEmployees();
            updateStatistics();

            showMessage("Employee deleted successfully!", "success");
        });

        // Add elements to employee card
        card.appendChild(heading);
        card.appendChild(email);
        card.appendChild(department);
        card.appendChild(salary);
        card.appendChild(deleteButton);

        // Add card to employee list
        employeeList.appendChild(card);
    });
}

// Update employee statistics
function updateStatistics() {

    const total = employees.length;

    totalEmployees.textContent = total;

    if (total === 0) {
        averageSalary.textContent = "₹0";
        highestSalary.textContent = "₹0";
        return;
    }

    // Calculate total salary
    const totalSalary = employees.reduce(function (sum, employee) {
        return sum + employee.salary;
    }, 0);

    // Calculate average salary
    const average = totalSalary / total;

    // Find highest salary
    const highest = Math.max(
        ...employees.map(function (employee) {
            return employee.salary;
        })
    );

    averageSalary.textContent = formatSalary(average);
    highestSalary.textContent = formatSalary(highest);
}

// Format salary in Indian Rupees
function formatSalary(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}

// Show validation and success messages
function showMessage(text, type) {

    message.textContent = text;

    if (type === "error") {
        message.style.color = "red";
    } else {
        message.style.color = "green";
    }
}

// Initial display
displayEmployees();
updateStatistics();
