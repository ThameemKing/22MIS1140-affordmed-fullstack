const http = require("http");
const dotenv = require("dotenv");
const { app } = require("./app");
const { initSocket } = require("./sockets");

dotenv.config();

const port = process.env.PORT || 5000;
const server = http.createServer(app);

initSocket(server);

server.listen(port, () => {
  // Server start log goes to file via logger middleware
});
