//#region Setup
const Discord = require("discord.js");
const fs = require("fs");
 
require("dotenv").config(); // Asegurar token

const client = new Discord.Client({partials : ["Message","Channel","REACTION"]});

client.events = new Discord.Collection()

client.commands = new Discord.Collection();


//#endregion

//#region Enventos nuevos
    var handler = [`command_handler`,`event_handler`];
    for (let i = 0; i < handler.length; i++) {
        require(`./handlers/${handler[i]}`)(client, Discord);
    }
//#endregion

client.login(process.env.DISCORD_TOKEN);