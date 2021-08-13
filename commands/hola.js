module.exports = {
    name : "hola",
    Descrip : "Saluda",
    aliases : ["hola","h"],
    execute (client,msg,args,Discord) {
        msg.channel.send("Que virgo sos");
    }
}