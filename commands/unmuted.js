var Roles = require("../json/RolesManager.json"); //Roles desde JSON
Roles = JSON.stringify(Roles);
Roles = JSON.parse(Roles);

module.exports = {
    name : "unmuted",
    Descrip : "",
    execute (client,msg,args,Discord) {
        const target = msg.mentions.users.first();
        if(target){
            let mainRole = msg.guild.roles.cache.get(Roles[0].Rol_id);
            let muteRole = msg.guild.roles.cache.get(Roles[2].Rol_id);
 
            let memberTarget= msg.guild.members.cache.get(target.id);
 
            memberTarget.roles.remove(muteRole);
            memberTarget.roles.add(mainRole);
            msg.channel.send(`<@${memberTarget.user.id}> es libre`);
        } else{
            msg.reply('No lo encontraron al rarito');
        }

    }
}