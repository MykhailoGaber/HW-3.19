const inputLink = document.querySelector("#validation-input");

const handleLink = (event) => {
  const input = event.currentTarget;
  const requiredLenght = Number(input.dataset.length);
  const currentLength = input.value.length;

  if (currentLength === requiredLenght) {
    input.classList.add("valid");
    input.classList.remove("invalid");
  } else {
    input.classList.add("invalid");
    input.classList.remove("valid");
  }
};

inputLink.addEventListener("blur", handleLink);
