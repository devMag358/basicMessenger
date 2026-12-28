
let socket = io()

let messageInput = document.getElementById("messageInput")
let messageBox = document.getElementById("messageBox")

//send message to server
function sendMessage() {
    let message = messageInput.value

    socket.emit("sendMessage", message)

    messageInput.value = ""
}

//receive message from server
function displayMessage(message) {
    let newMessage = document.createElement("p")

    newMessage.innerText = message

    messageBox.appendChild(newMessage)
}

socket.on("messageUpdate", displayMessage)
