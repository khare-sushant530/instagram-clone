require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/database");

// dns
const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8"]);

connectDB();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
