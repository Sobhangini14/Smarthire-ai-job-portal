const { MongoClient } = require("mongodb");

const uri ="mongodb+srv://testuser123:TestPass12345@cluster0.4pphwbj.mongodb.net/?appName=Cluster0"

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("Connected!");
  } catch (err) {
    console.error(err);
  }
}

run();