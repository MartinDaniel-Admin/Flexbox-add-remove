const container = document.getElementById("flex-container");
const addbtn = document.getElementById("add-button");
const removebtn = document.getElementById("remove-button");
const display = document.getElementById("display");
const justify = document.getElementById("justify");
const align = document.getElementById("align");
let count = 0;

addbtn.addEventListener("click", () => {
  count++;
  const item = document.createElement("div");
  item.classList.add("flex-item");
  item.textContent = count;
  container.appendChild(item);
});


removebtn.addEventListener("click", () => {
    container.innerHTML = '';
    count = 0;
});

display.addEventListener("change", e => {
    container.style.display = e.target.value;
  });
justify.addEventListener("change", e => {
  container.style.justifyContent = e.target.value;
});
align.addEventListener("change", e => {
  container.style.alignItems = e.target.value;
});
