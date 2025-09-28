// Import built-in Node.js readline module
const readline = require('readline');

// Create readline interface for capturing user input
const rl = readline.createInterface({
  input: process.stdin,   // Standard input (keyboard)
  output: process.stdout  // Standard output (terminal)
});

// Employee array to store data in memory
let employees = [
  { name: 'Alice', id: 'E101' },
  { name: 'Bob', id: 'E102' },
  { name: 'Charlie', id: 'E103' }
];

// Function to display the main menu
function showMenu() {
  console.log('\nEmployee Management System');
  console.log('1. Add Employee');
  console.log('2. List Employees');
  console.log('3. Remove Employee');
  console.log('4. Exit');
}

// Function to list all employees
function listEmployees() {
  console.log('\nEmployee List:');
  if (employees.length === 0) {
    console.log('No employees found.');
  } else {
    employees.forEach((employee, index) => {
      console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
    });
  }
}

// Function to add a new employee
function addEmployee() {
  // First, ask for employee name
  rl.question('Enter employee name: ', (name) => {
    // Then ask for employee ID
    rl.question('Enter employee ID: ', (id) => {
      
      // Check if employee ID already exists
      const existingEmployee = employees.find(emp => emp.id === id);
      
      if (existingEmployee) {
        console.log(`Employee with ID ${id} already exists.`);
      } else {
        // Add new employee to array
        employees.push({ name: name.trim(), id: id.trim() });
        console.log(`Employee ${name} (ID: ${id}) added successfully.`);
      }
      
      // Return to main menu
      showMenuAndGetChoice();
    });
  });
}

// Function to remove an employee by ID
function removeEmployee() {
  rl.question('Enter employee ID to remove: ', (id) => {
    
    // Find employee index in array
    const employeeIndex = employees.findIndex(emp => emp.id === id);
    
    if (employeeIndex !== -1) {
      // Remove employee from array
      const removedEmployee = employees.splice(employeeIndex, 1)[0];
      console.log(`Employee ${removedEmployee.name} (ID: ${id}) removed successfully.`);
    } else {
      console.log(`Employee with ID ${id} not found.`);
    }
    
    // Return to main menu
    showMenuAndGetChoice();
  });
}

// Function to handle user menu choice
function handleMenuChoice(choice) {
  console.log(''); // Add blank line for readability
  
  switch (choice) {
    case '1':
      addEmployee();
      break;
    case '2':
      listEmployees();
      showMenuAndGetChoice(); // Return to menu after listing
      break;
    case '3':
      removeEmployee();
      break;
    case '4':
      console.log('Thank you for using Employee Management System!');
      rl.close(); // Close readline interface
      break;
    default:
      console.log('Invalid choice. Please enter a number between 1 and 4.');
      showMenuAndGetChoice(); // Show menu again for invalid input
      break;
  }
}

// Function to display menu and get user choice
function showMenuAndGetChoice() {
  showMenu();
  rl.question('\nEnter your choice: ', (choice) => {
    handleMenuChoice(choice.trim());
  });
}

// Start the application
function startApp() {
  console.log('Welcome to Employee Management System!');
  showMenuAndGetChoice();
}

// Handle application exit gracefully
rl.on('close', () => {
  console.log('\nGoodbye!');
  process.exit(0);
});

// Handle Ctrl+C (SIGINT)
process.on('SIGINT', () => {
  console.log('\nApplication interrupted. Goodbye!');
  rl.close();
});

// Start the application
startApp();