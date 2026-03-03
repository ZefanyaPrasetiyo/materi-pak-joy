const express = require("express")
const app = express()
const port = 4000
app.use(express.json())

let number = 0

app.use((req, res, next)=>{
    const logUrl  = req.protocol + "://" + req.host + req.originalUrl
    console.log("access url ==========================================", logUrl)
})

function GanjilGenap(req, res, next) {
    number ++

    console.log("hasil", number)
    console.log(number %2 === 0 ? "genap" : "ganjil")

}

app.use(GanjilGenap)

function logger(req, res, next) {
    console.log("middleware jalan")
}

app.use(logger)

app.get("/dashboard",(req, res)=>{
    res.send("success")
})

app.listen(port, ()=>{
    console.log(`port is running in ${port}`)
})