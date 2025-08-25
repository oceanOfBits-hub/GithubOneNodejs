import express from "express";
const app = express();
import { MongoClient } from "mongodb";
import { connection } from "mongoose";

const databaseOne = "college";
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

client.connect().then((connection) => {
    const db = connection.db(databaseOne);
    
    app.get("/api", async(req, res) => {
        
    })
})
