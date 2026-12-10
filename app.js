
document.getElementById('operations').onclick = e => {
    const op = e.target.dataset.op;

    if (!op) return;

    const a = document.getElementById('a').value.trim();
    const b = document.getElementById('b').value.trim();

    const result = document.getElementById('result');

    // Check for blank inputs
    if (a === '' || b === '') {
        result.textContent = 'Please enter both numbers.';
        return;
    }

    // Convert inputs into numbers
    const num1 = Number(a);
    const num2 = Number(b);

    // Check for invalid numbers
    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        result.textContent = 'Please enter valid numbers.';
        return;
    }

    let answer;

    // Perform the selected operation
    switch (op) {
        case '+':
            answer = num1 + num2;
            break;

        case '-':
            answer = num1 - num2;
            break;

        case '*':
            answer = num1 * num2;
            break;

        case '/':
            if (num2 === 0) {
                result.textContent = 'Cannot divide by zero.';
                return;
            }
            answer = num1 / num2;
            break;

        default:
            result.textContent = 'Invalid operation.';
            return;
    }

    result.textContent = 'Result: ' + answer;
};
