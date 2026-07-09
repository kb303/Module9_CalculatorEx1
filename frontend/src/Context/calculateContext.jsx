import { createContext, useReducer, useEffect, useState } from "react";
import axios from "axios";

export const CalculateContext = createContext();

export default function CalculateProvider({ children }) {
  const [operator, setOperator] = useState("add");
  const [answer, setAnswer] = useState(0);
  const [firstNum, setFirstNum] = useState("");
  const [secNum, setSecNum] = useState("");

  const getAnswer = async () => {
    try {
      const response = await axios.get(`/api/${operator}`, {
        params: {
          num1: firstNum,
          num2: secNum,
        },
      });
      setAnswer(response.data);
    } catch (error) {
      console.error(
        "Error fetching data:",
        error.response?.data || error.message,
      );
    }
  };

  return (
    <CalculateContext.Provider
      value={{
        operator,
        setOperator,
        answer,
        setAnswer,
        firstNum,
        setFirstNum,
        secNum,
        setSecNum,
        getAnswer,
      }}
    >
      {children}
    </CalculateContext.Provider>
  );
}
