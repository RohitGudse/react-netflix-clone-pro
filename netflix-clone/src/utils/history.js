export const saveHistory = (movie) => {
  const history = JSON.parse(localStorage.getItem("history")) || [];
  history.push(movie);
  localStorage.setItem("history", JSON.stringify(history));
};