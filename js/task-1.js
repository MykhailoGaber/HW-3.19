const changeTheme = document.querySelector("form");

const handleChangeTheme = (event) => {
  const currentTheme = event.target.value;
  document.documentElement.dataset.theme = currentTheme;
};

changeTheme.addEventListener("change", handleChangeTheme);
