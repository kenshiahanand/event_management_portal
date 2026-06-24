const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://kenshiahanand_db_user:oWhy8bsQWdJ46qF3@ac-jmahovz-shard-00-00.aqtueaa.mongodb.net:27017,ac-jmahovz-shard-00-01.aqtueaa.mongodb.net:27017,ac-jmahovz-shard-00-02.aqtueaa.mongodb.net:27017/eventManagementDB?ssl=true&replicaSet=atlas-14nzv3-shard-0&authSource=admin&retryWrites=true&w=majority"
)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ MongoDB Error:", err));

const eventSchema = new mongoose.Schema({
  eventName: String,
  organizer: String,
  date: String,
  location: String,
  category: String
});

const Event = mongoose.model("Event", eventSchema);

app.get("/", (req,res)=>{
  res.send("Event Management Backend Running");
});

app.post("/event", async(req,res)=>{
  const event = new Event(req.body);
  await event.save();
  res.json({message:"Event Added"});
});

app.get("/event", async(req,res)=>{
  const events = await Event.find();
  res.json(events);
});

app.put("/event/:id", async(req,res)=>{
  await Event.findByIdAndUpdate(
    req.params.id,
    req.body
  );

  res.json({
    message:"Updated"
  });
});

app.delete("/event/:id", async(req,res)=>{
  await Event.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message:"Deleted"
  });
});

app.listen(5000, ()=>{
  console.log(
    "Server running on port 5000"
  );
});