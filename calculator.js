const calculationHistory = [];

function addCalculationToHistory(operand1, operand2, operator, result) {
  const calculation = {
    operand1,
    operand2,
    operator,
    result,
  };

  calculationHistory.push(calculation);
  return calculation;
}

function validateNumber(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error('Operands must be valid numbers.');
  }
}

function add(a, b) {
  validateNumber(a);
  validateNumber(b);

  const result = a + b;
  addCalculationToHistory(a, b, '+', result);
  return result;
}

function subtract(a, b) {
  validateNumber(a);
  validateNumber(b);

  const result = a - b;
  addCalculationToHistory(a, b, '-', result);
  return result;
}

function multiply(a, b) {
  validateNumber(a);
  validateNumber(b);

  const result = a * b;
  addCalculationToHistory(a, b, '*', result);
  return result;
}

function divide(a, b) {
  validateNumber(a);
  validateNumber(b);

  if (b === 0) {
    const result = 'Error: division by zero';
    addCalculationToHistory(a, b, '/', result);
    return result;
  }

  const result = a / b;
  addCalculationToHistory(a, b, '/', result);
  return result;
}

function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log('No stored calculations yet.');
    return calculationHistory;
  }

  const historyLines = calculationHistory.map((entry, index) => {
    return `${index + 1}. ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`;
  });

  historyLines.forEach((line) => console.log(line));
  return calculationHistory;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  displayHistory,
  calculationHistory,
};

if (require.main === module) {
  console.log('Calculator app starting...');
  console.log('Add: 5 + 3 =', add(5, 3));
  console.log('Subtract: 10 - 4 =', subtract(10, 4));
  console.log('Multiply: 7 * 6 =', multiply(7, 6));
  console.log('Divide: 21 / 3 =', divide(21, 3));
  console.log('Attempt divide by zero:', divide(9, 0));
  console.log('\nCalculation history:');
  displayHistory();
}
