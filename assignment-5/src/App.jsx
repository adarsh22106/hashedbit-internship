import React, { useState } from 'react';
import './App.css';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const handleCalc = (operation) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

    if (isNaN(a) || isNaN(b)) {
      setResult('Please enter valid numbers');
      return;
    }

    switch (operation) {
      case '+':
        setResult(a + b);
        break;
      case '-':
        setResult(a - b);
        break;
      case '*':
        setResult(a * b);
        break;
      case '/':
        setResult(b === 0 ? 'Cannot divide by zero' : a / b);
        break;
      default:
        setResult('');
    }
  };

  return (
    <div className="calculator-container">
      <h2>React Calculator</h2>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div>
        <button onClick={() => handleCalc('+')}>+</button>{' '}
        <button onClick={() => handleCalc('-')}>-</button>{' '}
        <button onClick={() => handleCalc('*')}>*</button>{' '}
        <button onClick={() => handleCalc('/')}>/</button>
      </div>

      <div>
        <strong>Result:</strong> {result}
      </div>
    </div>
  );
}

export default App;
