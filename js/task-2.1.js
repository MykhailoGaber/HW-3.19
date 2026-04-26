const nameInput = document.querySelector("#name-input");
const nameOutput = document.querySelector("#name-output");

const handleInput = (event) => {
  const inputValue = event.target.value;

  nameOutput.textContent = inputValue === "" ? "незнайомець" : inputValue;
};

nameInput.addEventListener("input", handleInput);
