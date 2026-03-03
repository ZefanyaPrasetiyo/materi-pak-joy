const express = require("express")
const app = express()
const port = 4000
const URL = "/"

app.get("/student", (req,res) => {
    res.json({
        message: "berhasil update murid ke "
    })
})

app.listen(port, ()=> {
    console.log(`port kamu ada di ${port}`)
})

const statusHander  = (err,req,res) => {
    let url = ""

    switch (url) {
        case '/unauthorized':
            app.get("/unauthorized",(req, res)=>{
                res.status(401)
                message = " permintaan ke server gagal, autentikasi tidak valid"
            })
            break;
        
        default:
            break;
    }
}

// app.post("/", (req, res) => {
//     const action = req.params.action
// })


app.get("/status/:type", (req,res)=>{
    const type = req.params.type
    let message = ""
    switch (type) {
        case "unauthorized":
           res.status(401)
           message = "permintaan ke server gagal, autentikasi tidak valid" 
            break;
          case "accesdennied":
           res.status(403)
           message = "Akses ditolak, kamu tidak punya izin" 
            break;
             case "halamanpindah":
           res.status(301)
           message = "301 pindah selamanya" 
            break;
              case "buatitem":
           res.status(201)
           message = "berhasil membuat item" 
            break;
              case "gagal":
           res.status(500)
           message = "500 Internal Server Error" 
            break;
            case "easteregg":
           res.status(600)
           message = "selamat dapat telor paskah" 
            break;
              case "geneppitu":
           res.status(670)
           message = "telor paskah king afgan" 
            break;
        default:
            res.status(800)
            message = "yahahai nyasar"
            break;

            
    }
    res.json({
        status: res.statusCode,
        message: message
    });
})

app.get("/hts/:type",(req,res)=>{
    const type  = req.params.type
    let message = ""
    if (type == "hahay") {
        res.status(201)
        message = "damn berhasil membuat"
    }
     if (type == "cihuyy") {
        res.status(500)
        message = "damn gagal"
    }
    res.json({
        status :  res.statusCode,
        message : message
    })
})
