import dns from "node:dns";

dns.lookup("api-inference.huggingface.co", (err, address) => {
  console.log("Error:", err);
  console.log("Address:", address);
});