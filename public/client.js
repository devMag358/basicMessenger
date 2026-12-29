let socket = io()

let messageInput = document.getElementById("messageInput")
let nameInput = document.getElementById("nameInput")
let messageBox = document.getElementById("messageBox")

//send message to server
function sendMessage() {
    let message = messageInput.value

    if (message.trim() !== "") {
        socket.emit("sendMessage", message)
    }

    messageInput.value = ""
}

//change player name
function changeName() {
    let newName = nameInput.value

    socket.emit("changeName", newName)

    nameInput.value = ""
}

//receive message from server
function displayMessage(senderID, playerName, message) {
    let newMessage = document.createElement("p")

    if (senderID === socket.id) {
        newMessage.innerText = "You: " + message
    } else {
        newMessage.innerText = playerName + ": " + message
    }

    messageBox.appendChild(newMessage)
}

socket.on("messageUpdate", displayMessage)
