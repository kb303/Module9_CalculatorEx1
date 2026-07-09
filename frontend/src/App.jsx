import { useContext, useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import axios from "axios";
import { CalculateContext } from "./Context/calculateContext";

function App() {
  const {
    operator,
    setOperator,
    answer,
    setAnswer,
    firstNum,
    setFirstNum,
    secNum,
    setSecNum,
    getAnswer,
  } = useContext(CalculateContext);

  async function handleAction(e) {
    e.preventDefault();
    getAnswer();
  }

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Stack spacing={2}>
          <Typography variant="h1" gutterBottom>
            Calculator
          </Typography>
          <form onSubmit={handleAction}>
            <div>
              <TextField
                fullWidth
                id="standard-basic"
                label="First Number"
                variant="standard"
                value={firstNum}
                onChange={(e) => setFirstNum(e.target.value)}
              />
            </div>
            <div>
              <TextField
                fullWidth
                id="standard-basic"
                label="Second Number"
                variant="standard"
                value={secNum}
                onChange={(e) => {
                  setSecNum(e.target.value);
                }}
              />
            </div>
            <div>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Operator</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  label="Operator"
                  value={operator}
                  onChange={(e) => {
                    setOperator(e.target.value);
                    console.log(operator);
                  }}
                >
                  <MenuItem value={"add"}>+</MenuItem>
                  <MenuItem value={"subtract"}>-</MenuItem>
                  <MenuItem value={"multiply"}>*</MenuItem>
                  <MenuItem value={"divide"}>/</MenuItem>
                </Select>
              </FormControl>
            </div>
            <div>
              <Button variant="contained" type="submit">
                Calculate
              </Button>
            </div>
          </form>
          <Typography variant="h3" gutterBottom>
            The answer is {answer}
          </Typography>
        </Stack>
      </Box>
    </>
  );
}

export default App;
