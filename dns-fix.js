import dns from "dns";
dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

dns.promises
    .resolveSrv("_mongodb._tcp.dear-me.6nwfzj5.mongodb.net")
    .then(result => {
        console.log("✅ SRV DNS works!");
        console.log(result);
    })
    .catch(error => {
        console.error("❌ DNS error:", error);
    });