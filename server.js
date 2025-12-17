const http =require("http")
const requestHandler =require("./user")

 const server = http.createServer(requestHandler);

server.listen(3000, () => {
  console.log(`server is running on address http://localhost:3000`);
});