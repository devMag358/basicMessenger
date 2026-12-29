let express = require("express")
let app = express()
let http = require("http")
let server = http.createServer(app)
let { Server } = require("socket.io")
let io = new Server(server)

app.use(express.static("public"))

io.on("connection", function(socket) {
    console.log("Player connected: " + socket.id)

    //store this player's name
    let playerName = socket.id

    //listen for a message
    socket.on("sendMessage", function(message) {

        //send message and player ID to everyone
        io.emit("messageUpdate", socket.id, playerName, message)
    })

    //change player name
    socket.on("changeName", function(newName) {
        if (newName.trim() !== "") {
            playerName = newName
        }
    })
})

server.listen(3000, function() {
    console.log("Server running on port 3000")
})
