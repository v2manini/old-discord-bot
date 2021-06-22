const ms = require('ms');
module.exports = {
    name : "muted",
    Descrip : "",
    execute (client,msg,args,Discord) {
        const target = msg.mentions.users.first();
        if (target) {
 
            //let mainRole = msg.guild.roles.cache.find(role => role.name === 'member');
            let mainRole = msg.guild.roles.cache.get('845779322563723315');
            let muteRole = msg.guild.roles.cache.get('845779066435010571');

            let modRole = msg.guild.roles.cache.get('854979027668566036');
 
            let memberTarget = msg.guild.members.cache.get(target.id);
 
            if (!args[1]) {
                memberTarget.roles.remove(mainRole);
                memberTarget.roles.remove(modRole);
                memberTarget.roles.add(muteRole);

                    msg.channel.send(`<@${memberTarget.user.id}> fue al ricón`);
                return
            }
                memberTarget.roles.remove(mainRole);
                memberTarget.roles.remove(modRole);
                memberTarget.roles.add(muteRole);
            
                msg.channel.send(`A <@${memberTarget.user.id}> le callaron la boca por ${ms(ms(args[1]))}`);
 
            setTimeout(function () {
                memberTarget.roles.remove(muteRole.id);
                memberTarget.roles.add(mainRole.id);
            }, ms(args[1]));
        } else {
                msg.channel.send('Dale duro ponele media pila');
        }
    }
}