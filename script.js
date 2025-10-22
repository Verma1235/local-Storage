// 🔸 Load existing data from localStorage or start empty
let students = JSON.parse(localStorage.getItem("studentsData")) || [];

// 🔸 Save back to localStorage
localStorage.setItem("studentsData", JSON.stringify(students));

let name1 = document.querySelector("#name");
let email = document.querySelector("#email");
let btn = document.querySelector("#Add");
let table = document.querySelector("#tableDATA");

// 🔹 Event listener for Add button
btn.addEventListener("click", () => {
    let nameVal = name1.value.trim();
    let emailVal = email.value.trim();

    if (nameVal !== "" && emailVal !== "") {
        let userID = "ID" + Math.floor(Math.random() * 10000);

        // Get existing data
        let existingData = JSON.parse(localStorage.getItem("studentsData")) || [];

        // Add new student
        existingData.push({ id: userID, name: nameVal, email: emailVal });

        // Save updated data
        localStorage.setItem("studentsData", JSON.stringify(existingData));

        alert("Added successfully!");

        // Clear inputs
        name1.value = "";
        email.value = "";

        // Refresh table
        loadData();
    } else {
        alert("Please fill all fields.");
    }
});

// 🔹 Function to load and display data
function loadData() {
    let stuData = JSON.parse(localStorage.getItem("studentsData")) || [];

    // Clear old table rows
    table.innerHTML = "";

    // Loop and display
    stuData.forEach(element => {
        let row = document.createElement("tr");
        row.innerHTML = `
          <td>${element.id}</td>
          <td>${element.name}</td>
          <td>${element.email}</td>
          <td class='del-btn' data-id='${element.id}' data-name='${element.email}'> delete </td>
        `;
        table.append(row);
    });
}




// 🔸 Load pre-existing data when page opens
loadData();

// let delBtn = document.querySelector("#tableDATA");
table.addEventListener("click",(event) => {
    let idTodel=event.target.getAttribute("data-id");
     let emailtodel=event.target.getAttribute("data-email");
    // let ask=confirm("Are you sure !! Do you want to delete !!");

  

        let students=JSON.parse(localStorage.getItem("studentsData"));
        let updated=students.filter(stu => stu.id !== idTodel && stu.email !== emailtodel);
        localStorage.setItem("studentsData",JSON.stringify(updated));
        loadData();
    
})

