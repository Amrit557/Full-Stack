const readline = require('readline');

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Employee array to store all employees
let employees = [
  { name: 'Alice', id: 'E101' },
  { name: 'Bob', id: 'E102' },
  { name: 'Charlie', id: 'E103' }
];

// Function to display the menu
function showMenu() {
  console.log('\nEmployee Management System');
  console.log('1. Add Employee');
  console.log('2. List Employees');
  console.log('3. Remove Employee');
  console.log('4. Exit');
}

// Function to list all employees
function listEmployees() {
  if (employees.length === 0) {
    console.log('\nNo employees found.');
  } else {
    console.log('\nEmployee List:');
    employees.forEach((employee, index) => {
      console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
    });
  }
}

// Function to add a new employee
function addEmployee() {
  rl.question('Enter employee name: ', (name) => {
    rl.question('Enter employee ID: ', (id) => {
      // Check if employee ID already exists
      const existingEmployee = employees.find(emp => emp.id === id);
      if (existingEmployee) {
        console.log(`Employee with ID ${id} already exists.`);
      } else {
        employees.push({ name, id });
        console.log(`Employee ${name} (ID: ${id}) added successfully.`);
      }
      showMenuAndGetChoice();
    });
  });
}

// Function to remove an employee
function removeEmployee() {
  rl.question('Enter employee ID to remove: ', (id) => {
    const employeeIndex = employees.findIndex(emp => emp.id === id);
    
    if (employeeIndex !== -1) {
      const removedEmployee = employees[employeeIndex];
      employees.splice(employeeIndex, 1);
      console.log(`Employee ${removedEmployee.name} (ID: ${id}) removed successfully.`);
    } else {
      console.log(`Employee with ID ${id} not found.`);
    }
    showMenuAndGetChoice();
  });
}

// Function to handle user menu choice
function handleChoice(choice) {
  switch (choice) {
    case '1':
      addEmployee();
      break;
    case '2':
      listEmployees();
      showMenuAndGetChoice();
      break;
    case '3':
      removeEmployee();
      break;
    case '4':
      console.log('\nThank you for using Employee Management System!');
      rl.close();
      break;
    default:
      console.log('\nInvalid choice. Please enter a number between 1 and 4.');
      showMenuAndGetChoice();
      break;
  }
}

// Function to show menu and get user choice
function showMenuAndGetChoice() {
  showMenu();
  rl.question('\nEnter your choice: ', handleChoice);
}

// Export functions for testing or other modules
module.exports = {
  employees,
  addEmployee: (name, id) => {
    const existingEmployee = employees.find(emp => emp.id === id);
    if (existingEmployee) {
      return { success: false, message: `Employee with ID ${id} already exists.` };
    } else {
      employees.push({ name, id });
      return { success: true, message: `Employee ${name} (ID: ${id}) added successfully.` };
    }
  },
  removeEmployee: (id) => {
    const employeeIndex = employees.findIndex(emp => emp.id === id);
    if (employeeIndex !== -1) {
      const removedEmployee = employees[employeeIndex];
      employees.splice(employeeIndex, 1);
      return { success: true, message: `Employee ${removedEmployee.name} (ID: ${id}) removed successfully.` };
    } else {
      return { success: false, message: `Employee with ID ${id} not found.` };
    }
  },
  listEmployees: () => employees
};

// Start the CLI application only if this file is run directly
if (require.main === module) {
  console.log('Welcome to Employee Management System!');
  showMenuAndGetChoice();

  // Handle application exit
  rl.on('close', () => {
    console.log('\nGoodbye!');
    process.exit(0);
  });
}