import express from "express";
import cors from "cors";
import mongodb from "mongodb";

const PORT = 5050;

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const MongoClient = mongodb.MongoClient;
const MONGO_URL = "mongodb://admin:qwerty@localhost:27017";

// GET all users
app.get("/getUsers", async (req, res) => {
  let client = new MongoClient(MONGO_URL);
  await client.connect();
  console.log("database connected successfully");

  const db = client.db("mydatabase");

  const data = await db.collection("users").find().toArray();

  // client.close();
  res.status(200).json(data);
});

// POST new user
app.post("/addUser", async (req, res) => {
  let client = new MongoClient(MONGO_URL);
  await client.connect();
  console.log("database connected successfully");
  const newUser = req.body;
  console.log(req.body);
  const db = client.db("mydatabase");

  const data = await db.collection("users").insertOne(newUser);

  // console.log(data);
  // console.log("data inserted into DB");
  res.status(201).json({ message: "User added successfully", data });
  // client.close();
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
