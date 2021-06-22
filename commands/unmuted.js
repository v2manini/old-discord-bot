module.exports = {
    name : "unmuted",
    Descrip : "",
    execute (client,msg,args,Discord) {
        const target = msg.mentions.users.first();
        if(target){
            let mainRole = msg.guild.roles.cache.get('845779322563723315');
            let muteRole = msg.guild.roles.cache.get('845779066435010571');
 
            let memberTarget= msg.guild.members.cache.get(target.id);
 
            memberTarget.roles.remove(muteRole);
            memberTarget.roles.add(mainRole);
            msg.channel.send(`<@${memberTarget.user.id}> es libre`);
        } else{
            msg.reply('No lo encontraron al rarito');
        }

    }
}