const express = require("express")
const sqlite3 = require("sqlite3").verbose()
const bodyParser = require("body-parser")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(bodyParser.json())
app.use(express.static("public"))

const db = new sqlite3.Database("./database.db")

db.run(`
CREATE TABLE IF NOT EXISTS stories(
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT,
content TEXT,
author TEXT,
beta_votes INTEGER DEFAULT 0,
based_votes INTEGER DEFAULT 0
)
`)

app.get("/api/stories",(req,res)=>{

db.all("SELECT * FROM stories",(err,rows)=>{
res.json(rows)
})

})

app.post("/api/story",(req,res)=>{

const {title,content,author}=req.body

db.run(
"INSERT INTO stories(title,content,author) VALUES(?,?,?)",
[title,content,author],
()=>res.json({success:true})
)

})

app.post("/api/vote",(req,res)=>{

const {id,type}=req.body

const col = type==="beta"?"beta_votes":"based_votes"

db.run(`UPDATE stories SET ${col}=${col}+1 WHERE id=?`,[id])

res.json({success:true})

})

app.post("/api/ai",(req,res)=>{

const score=Math.floor(Math.random()*100)

let text=""

if(score>70) text="顶级舔狗"
else if(score>40) text="中度舔狗"
else text="正常人类"

res.json({result:`舔狗指数 ${score}% ：${text}`})

})

app.get("/api/leaderboard",(req,res)=>{

db.all(
"SELECT * FROM stories ORDER BY beta_votes DESC LIMIT 10",
(err,rows)=>res.json(rows)
)

})

app.listen(3000,()=>{

console.log("Server running at http://localhost:3000")

})