const toNumber = (value) => Number(value);

const add = (a, b) => {
  const num1 = toNumber(a);
  const num2 = toNumber(b);
  return num1 + num2;
};

const subtract = (a, b) => {
  const num1 = toNumber(a);
  const num2 = toNumber(b);
  return num1 - num2;
};

const divide = (a, b) => {
  const num1 = toNumber(a);
  const num2 = toNumber(b);
  return num1 / num2;
};

const multiply = (a, b) => {
  const num1 = toNumber(a);
  const num2 = toNumber(b);
  return num1 * num2;
};

module.exports = { add, subtract, divide, multiply };
