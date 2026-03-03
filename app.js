const express = require("express")
const app = express()
const port = 4000

app.get("/student/2", (req,res) => {
    res.json({
        message: "berhasil update murid ke "
    })
})


app.get("/",(req, res)=>{
    res.json({
        message: "damn berhasil"
    })
})
// app.get("/student", (req, res)=> {
//     res.json({
//         message:"yosi cantik"
//     })
// })

app.listen(port, ()=> {
    console.log(`port kamu ada di ${port}`)
})
