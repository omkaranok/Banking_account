const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri, {
    maxPoolSize: 5,
    minPoolSize: 2
});

async function setup() {
    await client.connect();
    const db = client.db("race_demo");
    const orders = db.collection("orders");

    await orders.deleteMany({});
    await orders.insertOne({
        _id: 123,
        status: "new",
        version: 1
    });

    console.log("Initial order inserted");
    return orders;
}

module.exports = { setup, client };
