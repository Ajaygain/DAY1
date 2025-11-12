const express = require("express");
require('dotenv').config();
const cors = require("cors");

const routes = require("./src/route/route");

// const routes = require("./src/Routes/route");


const app = express();

// Middlewares
app.use(cors());

app.use(express.json());


app.get("/", (req, res) => {
  res.json({ message: "API is running 🚀" });
});


 app.use("/api", routes);

// Server
const PORT = process.env.PORT || 5000;

const data = {
    "name": "John Doe",
    "age": 30,
    "city": "New York"
}

console.log("1",data);

data["country"] = "USA";

console.log("after add",data);

delete data.age;

console.log("after delete",data);

data.city = "Los Angeles";
data["age"] = 31;

console.log("after update",data);

data["array"] = [1,2,3,4,5,6,7,8,9,10];
console.log("after add array",data);

data["json"] = {"key1": "value1", "key2": "value2"};
console.log("after add json",data);

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));







