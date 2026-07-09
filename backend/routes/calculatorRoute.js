const express = require("express");
const router = express.Router();

const {
  add,
  subtract,
  multiply,
  divide,
} = require("../controllers/calculatorController");

router.get("/:operator", (req, res) => {
  const { operator } = req.params;
  const { num1, num2 } = req.query;

  let answer;

  if (operator === "subtract") {
    answer = subtract(num1, num2);
  } else if (operator === "multiply") {
    answer = multiply(num1, num2);
  } else if (operator === "divide") {
    answer = divide(num1, num2);
  } else if (operator === "add") {
    answer = add(num1, num2);
  } else {
    return res.status(400).json({ error: "Unsupported operator" });
  }

  res.status(200).json(answer);
});

module.exports = router;
