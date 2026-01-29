const inp = document.querySelector("input");
const submitBtn = document.querySelector(".submit");
const clearBtn = document.querySelector(".clear");
const updatBtn = document.querySelector(".update");
const tbody = document.querySelector("tbody");

let tasks = JSON.parse(localStorage.getItem("todo")) || [];

submitBtn.addEventListener("click", () => {
  // console.log("working......");
  const d = new Date();
  const dateAndTime = d.toLocaleString();
  console.log(dateAndTime);

  tasks.push({
    text: inp.value,
    dateTime: dateAndTime,
  });

  localStorage.setItem("todo", JSON.stringify(tasks));
  handleDisplay();
  inp.value = "";
});

let handleDisplay = () => {
  tbody.innerHTML = "";

  tasks.map((tsk, idx) => {
    tbody.innerHTML += `
    
            <tr>
                <td>${idx + 1}</td>
                <td>${tsk.text}</td>
                <td>${tsk.dateTime}</td>
                <td>
                    <button onClick="handleEdit(${idx})" class="btn edit">Edit</button>
                    <button onClick="handleDelete(${idx})" class="btn delete">Delete</button>
                </td>
            </tr>
    
    `;
  });
};

handleDisplay();

let currentIndex = null;

const handleEdit = (idx) => {
  currentIndex = idx;
  inp.value = tasks[currentIndex].text;

  updatBtn.style.display = "inline-block";
  submitBtn.style.display = "none";

  localStorage.setItem("todo", JSON.stringify(tasks));
  handleDisplay();
};

updatBtn.addEventListener("click", () => {
  tasks[currentIndex].text = inp.value;
  localStorage.setItem("todo", JSON.stringify(tasks));

  inp.value = "";
  updatBtn.style.display = "none";
  submitBtn.style.display = "inline-block";
  handleDisplay();
});

const handleDelete = (idx) => {
  tasks.splice(idx, 1);

  localStorage.setItem("todo", JSON.stringify(tasks));
  handleDisplay();
};

clearBtn.addEventListener("click", () => {
  tasks = [];
  localStorage.removeItem("todo");
  handleDisplay();
});
