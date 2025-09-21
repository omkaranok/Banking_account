const os = require('os');
const cluster = require('cluster');
const express = require('express');
const mongoose = require('mongoose');
const Router = require('./routes');
const app = express();

app.use(express.json());
app.use('/api', Router);

async function connectDB() {
    await mongoose.connect("mongodb://localhost:27017,localhost:27018,localhost:27019/?replicaSet=rs0");
    console.log(`✅ DB connected on process ${process.pid}`);
}

if (cluster.isMaster) {
    (async () => {
        await connectDB();
        // const existing = await Product.findOne({ name: "Product 1" });
        // if (!existing) {
        //     await Product.create({ name: "Product 1", stock: 5 });
        //     console.log("📦 Initial product inserted by master");
        // } else {
        //     console.log("ℹ️ Product already exists, skipping insert");
        // }
        // await mongoose.disconnect();
    })();

    const numCpu = os.cpus().length;
    console.log(`👑 Master ${process.pid} running with ${numCpu} workers`);

    for (let i = 0; i < numCpu; i++) {
        cluster.fork();
    }

    cluster.on("exit", (worker) => {
        console.log(`⚠️ Worker ${worker.process.pid} died, restarting...`);
        cluster.fork();
    });

} else {
    connectDB().then(() => {
        // app.get('/buy', async (req, res) => {
        //     const product = await Product.findOne({});
        //     if (product && product.stock > 0) {
        //         product.stock = product.stock - 1;

        //         await new Promise(r => setTimeout(r, 200));

        //         await product.save();
        //         res.send(`Success by worker ${process.pid}, stock left = ${product.stock}`);
        //     } else {
        //         res.send(`Out of stock by worker ${process.pid}`);
        //     }
        // });

        // app.get('/buy', async (req, res) => {
        //     const product = await Product.findOneAndUpdate(
        //         { stock: { $gt: 0 } },   // only if stock > 0
        //         { $inc: { stock: -1 } }, // decrement atomically
        //         { new: true }            // return updated doc
        //     );

        //     if (product) {
        //         res.status(200).send(`Success by worker ${process.pid}, stock left = ${product.stock}`);
        //     } else {
        //         res.status(200).send(`Out of stock by worker ${process.pid}`);
        //     }
        // });

        app.get('/', async (req, res) => {
            res.status(201).send(`Success by worker ${process.pid}, stock left = ${product.stock}`);
        })

        app.listen(3000, () => {
            console.log(`Worker ${process.pid} started on port 3000`);
        });
    });
}
