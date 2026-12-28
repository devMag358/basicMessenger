
let express = require("express")
let app = express()
let http = require("http")
let server = http.createServer(app)
let { Server } = require("socket.io")
let io = new Server(server)

app.use(express.static("public"))

io.on("connection", function(socket) {
    console.log("A player connected!")

    //listen for a message from a player
    socket.on("sendMessage", function(message) {

        //send message to everyone
        io.emit("messageUpdate", message)
    })
})

server.listen(3000, function() {
    console.log("Server running on port 3000")
})
