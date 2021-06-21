//#region Setup
const Discord = require("discord.js");
const fs = require("fs");

require("dotenv").config(); // Asegurar token
const client = new Discord.Client();

const Pref ="-r " 

//#endregion

//#region Para separar los comandos del index
client.commands = new Discord.Collection();

const commandFiles = fs.readdirSync(`./commands`).filter(file => file.endsWith(".js") );
for (const file of commandFiles){
    const command = require(`./commands/${file}`);

    client.commands.set(command.name, command);
}
//#endregion

//#region Variables
var Varcomands = [
    {
        Namcom : "hola",
        Action : "Que virgo sos",
    },
    {
        Namcom : "muted",
    },
    {
        Namcom : "unmuted",
    },
]
//#endregion

//#region  Eventos 
client.once("ready", function () {
    console.log(`Esta vivo`);
});
client.on("message", function (msg) {
    if (!msg.content.startsWith(Pref)||msg.author.bot) return;

    const args = msg.content.slice(Pref.length).split(/ +/);
    const command = args.shift().toLocaleLowerCase();

    Comandos(command,msg,args);
});

function Comandos(command,msg,args) {
    for (let i = 0; i < Varcomands.length; i++) {
        //console.log(command)
        if(Varcomands[i].Namcom === command){
            client.commands.get(Varcomands[i].Namcom).execute(msg,args);
        }
    }
}
//#endregion

client.login(process.env.DISCORD_TOKEN);