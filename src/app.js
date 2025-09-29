const readline = require('readline');

const employees = [
    { name: "Alice", id: "E101" },
    { name: "Bob", id: "E102" },
    { name: "Charlie", id: "E103" }
];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function displayMenu() {
    console.log("\nEmployee Management System");
    console.log("1. Add Employee");
    console.log("2. List Employees");
    console.log("3. Remove Employee");
    console.log("4. Exit");
}


function handleChoice() {
    displayMenu();
    rl.question("Enter your choice: ", (choice) => {
        switch (choice.trim()) {
            case '1':
                addEmployee();
                break;
            case '2':
                listEmployees();
                handleChoice();
                break;
            case '3':
                removeEmployee();
                break;
            case '4':
                console.log("Exiting Employee Management System. Goodbye!");
                rl.close();
                break;
            default:
                console.log("Invalid choice. Please enter a number between 1 and 4.");
                handleChoice();
                break;
        }
    });
}

function addEmployee() {
    rl.question("Enter employee name: ", (name) => {
        rl.question("Enter employee ID: ", (id) => {
            const newEmployee = {
                name: name.trim(),
                id: id.trim()
            };
            employees.push(newEmployee);
            console.log(`Employee ${newEmployee.name} (ID: ${newEmployee.id}) added successfully.`);

            handleChoice();
        });
    });
}

function listEmployees() {
    console.log("\nEmployee List:");
    if (employees.length === 0) {
        console.log("No employees currently in the system.");
        return;
    }
    employees.forEach((emp, index) => {
        console.log(`${index + 1}. Name: ${emp.name}, ID: ${emp.id}`);
    });
}

function removeEmployee() {
    rl.question("Enter employee ID to remove: ", (idToRemove) => {
        const initialLength = employees.length;
        const targetId = idToRemove.trim();

        const index = employees.findIndex(emp => emp.id === targetId);

        if (index !== -1) {
            const removedEmployee = employees[index];

            employees.splice(index, 1);
            console.log(`Employee ${removedEmployee.name} (ID: ${removedEmployee.id}) removed successfully.`);
        } else {
            console.log(`Error: Employee with ID ${targetId} not found.`);
        }

        handleChoice();
    });
}

handleChoice();