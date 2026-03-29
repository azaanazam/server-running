const http = require("http");
const path = require("path");


const server = http.createServer((req, res) =>{
    const pathname = req.url

    console.log(pathname)

    if(pathname == "/shirt"){
        res.end("shirt wala page")
    }

    else if(pathname == "/show"){
        res.end("show wala page")
    }

    else(
        res.end("page not found")
    )
})


server.listen(8000, "127.0.0.1", () => {
    console.log("server is running on port 8000")
})