
const fs =require("fs")

const requestHandler= ((req, res) => {
  console.log(req.url, req.method);

if(req.url==="/"){
  res.setHeader("content-type", "text/html");
  res.write(`
  <html>
    <head>
   <title>Coding with gautam</title>
    </head>
    <body>
    <h2>Enter your detalis</h2>
      <form  action="/submit-detalis" method="POST"> 
        <input type="text" id="username" placeholder="Enter your name" />
         <br>    </br>
        <label for="male"> Male<label>
        <input type="radio" id="male" name="gender" value="male"/>
         <label for="female"> Female</label >
       <input type="radio" id="female" name="gender" value="female"/ >
      <label for="other"> Other</label >
       <input type="radio" id="other" name="gender" value="other"/ > 
       <br>     </br>
       <input type="submit" />
       </form>
    </body>
  </html>   
  `);
   return res.end();

  }
  else if (
    req.url.toLocaleLowerCase() === "/submit-detalis" &&
    req.method == "POST" ) {
      const body =[];
      req.on('data' ,(chunk)=>{
      console.log(chunk)
      body.push(chunk)
    });
    req.on('end',()=>{
    const fullBody=   Buffer.concat(body).toString();
    console.log(fullBody)
    })
    fs.writeFileSync("gautam.txt", "gautam ");
    res.statusCode = 200;
    res.setHeader("location", "/");
  }

  res.setHeader("Content-Type", "text/html ")
  res.write(`
    <html>
      <head> 
      <title>Coding with gautam</title>
      </head>
      <body>
     <h2>Thank you </h2>
    </body>
    </html>  

    `);


});

module.exports =requestHandler;

