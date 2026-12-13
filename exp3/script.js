showMessages();
function saveMessage() 
{
    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();
    const email = document.getElementById("email").value.trim();

    if (name === "" || message === "" || email === "") {
        alert("Please fill in all fields.");
        return;
    }
    let messages=JSON.parse(localStorage.getItem("messages"))||[];
    messages.push({name,email,message});
    localStorage.setItem("messages", JSON.stringify(messages));
    document.getElementById('status').innerText = "Message saved successfully!";
    document.getElementById("name").value = "";
    document.getElementById("message").value = "";
    document.getElementById("email").value = "";

    showMessages();
}

function showMessages() {
    const messages=JSON.parse(localStorage.getItem('messages'))||[];
    const table=document.getElementById('table');
    table.innerHTML="<tr><th>Name</th><th>Email</th><th>Message</th></tr>";
    messages.forEach(item => {
        table.innerHTML += `<tr><td>${item.name}</td><td>${item.email}</td><td>${item.message}</td></tr>`;
    });
}