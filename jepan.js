const express = require("express")
const app = express()
const port = 4000
app.use(express.json())


app.post("/register",(req, res)=>{
    const email = req.body.email
    const password = req.body.password
    const nama = req.body.nama
    if (!email || !password || !nama) {
        return res.json({
            status: "gagal",
            Message: "Email, password, dan nama dibutuhkan" 
        });
    } else {   
        res.json({
            status: "berhasil",
            message: `User dengan email: ${email}, dan nama: ${nama} berhasil terdaftar`
        })
    }
    
})

app.listen(port, ()=> {
    console.log(`port kamu ada di ${port}`)
})