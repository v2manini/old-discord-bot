var Roles = require("../json/RolesManager.json"); //Roles desde JSON
Roles = JSON.stringify(Roles);
Roles = JSON.parse(Roles);

module.exports = {
    name : "vote",
    Descrip : "Permite votar",
        execute (client,msg,args,Discord) {
            msg.channel.send("Funca");
        }
}