const tableStudents = document.querySelector("#tableStudents");
let urlAvatar =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr0R0KswnhNi-1bsU96g79bF4IafZtcrAVzg&s";
let urlApi = "https://69844e0a885008c00db0ad12.mockapi.io/students/students";
let idStudents = -1;

let text = document.querySelector("#username");
let phones = document.querySelector("#phone");
let btnSave = document.querySelector("#btnSave");
let elementNameForUpdate = null;
let elementPhoneForUpdate = null;

function createRow(data) {
  let row = document.createElement("tr");
  let arrCell = [];
  for (let key in data) {
    let cell = document.createElement("td");
    if (key != "avatar") cell.innerText = data[key];
    else cell.innerHTML = `<img src="${data[key]}" class="img" />`;
    arrCell.push(cell);
  }
  row.appendChild(arrCell[3]);
  row.appendChild(arrCell[1]);
  row.appendChild(arrCell[0]);
  row.appendChild(arrCell[2]);

  let td1 = document.createElement("td");

  let btnDelete = document.createElement("button");
  btnDelete.classList.add("btn", "bg-danger");
  btnDelete.innerText = "Delete";

  let btnUpdate = document.createElement("button");
  btnUpdate.classList.add("btn", "bg-warning");
  btnUpdate.innerText = "Edit";

  btnDelete.value = data.id;
  btnUpdate.value = data.id;

  btnDelete.onclick = (e) => {
    fetch(
      `https://69844e0a885008c00db0ad12.mockapi.io/students/students/${data.id}`,
      {
        method: "DELETE",
      },
    )
      .then((res) => res.json())
      .then((student) => {
        if (student.id == data.id) {
          row.remove();
        }
      });
  };

  btnUpdate.onclick = (e) => {
    idStudents = data.id;
    text.value = data.name;
    phones.value = data.phone;
    console.log(elementNameForUpdate);
    console.log(elementPhoneForUpdate);
    elementNameForUpdate = arrCell[0];
    elementPhoneForUpdate = arrCell[2];
    text.focus();
  };

  td1.appendChild(btnDelete);
  td1.appendChild(btnUpdate);
  row.appendChild(td1);
  return row;
}

function students() {
  fetch(urlApi)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      for (let i of data) tableStudents.appendChild(createRow(i));
    })
    .catch((err) => {
      console.log(err);
    });
}
students();

const headerTable =
  "<tr><th>ID</th><th>Avatar</th><th>Full Name</th><th>Action</th></tr>";
btnSave.onclick = (e) => {
  let name = text.value;
  let phone = phones.value;
  if (name != "") {
    if (idStudents == -1) {
      fetch("https://69844e0a885008c00db0ad12.mockapi.io/students/students/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          phone: phone,
          avatar: urlAvatar,
        }),
      })
        .then((res) => res.json())
        .then((student) => {
          if (student.name == name) {
            tableStudents.appendChild(createRow(student));
            text.value = "";
            phones.value = "";
            alert("Thêm thành công !");
          } else {
            fetch(
              `https://69844e0a885008c00db0ad12.mockapi.io/students/students/${student.id}`,
              {
                method: "DELETE",
              },
            );
          }
        });
    } else {
      fetch(
        `https://69844e0a885008c00db0ad12.mockapi.io/students/students/${idStudents}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            phone: phone,
          }),
        },
      )
        .then((res) => res.json())
        .then((student) => {
          if (student.name == name) {
            text.value = "";
            phones.value = "";
            idStudents = -1;
            elementNameForUpdate.innerText = student.name;
            elementPhoneForUpdate.innerText = student.phone;
            alert("Cập nhật thành công !");
          } else {
            alert("Cập nhật thất bại !");
          }
        });
    }
  } else alert("Vui lòng nhập tên !");
};
