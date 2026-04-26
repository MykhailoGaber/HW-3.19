const fontSizeControl = document.querySelector("#font-size-control");
const text = document.querySelector("#text");

const handleSize = (event) => {
  const currentSize = event.currentTarget.value;

  text.style.fontSize = `${currentSize}px`;
};
fontSizeControl.addEventListener("input", handleSize);
