const ms = require('ms');

var Roles = require("../json/RolesManager.json"); //Roles desde JSON
var Canales = require("../json/config-channel.json"); //Canales desde JSON

Roles = JSON.stringify(Roles);
Roles = JSON.parse(Roles);

module.exports = {
    name : "vote",
    Descrip : "Permite emepezar las elecciones",
    aliases : ["votar","vote","v-vote"],
       async execute (client,msg,args,Discord) {
           //if(!msg.guild.roles.cache.has("RoleId"));
           let Idown = "401152863406915589";
           if(msg.author.id !== Idown) return msg.channel.send("No podes hacer eso");
           if(!args[0]) return msg.channel.send(`Faltó porner cuanto va a durar la votación`);

           //console.table(Roles);
            let RoleVotar =  msg.guild.roles.cache.get(Roles[3].Rol_id);
            let CanalAnunc = client.channels.cache.get(Canales.Anuncio_Channel);
            let VectUsrRol = [];

            const Emoji = "🗳️";

            let MsgEmbed = await CanalAnunc.send(EmbledCreated());
            MsgEmbed.react(Emoji);
            msg.channel.send(`Se ha estalecido la votación por ${ms(ms(args[0]))}`);

        //#region Remover y Tener el Rol
            client.on("messageReactionAdd", async function (reaction, user) {
                if(reaction.message.partial) await reaction.message.fetch();
                    if(reaction.partial) await reaction.fetch();
                    if(user.bot) return;
                    if(!reaction.message.guild) return;

                    if(reaction.message.channel.id == CanalAnunc ){
                        if(reaction.emoji.name === Emoji ){
                            await reaction.message.guild.members.cache.get(user.id).roles.add(RoleVotar);
                            VectUsrRol.push(user.id.toString());
                        }
                } else {return;}
            });
            
            client.on("messageReactionRemove", async function (reaction, user) {
                if(reaction.message.partial) await reaction.message.fetch();
                    if(reaction.partial) await reaction.fetch();
                    if(user.bot) return;
                    if(!reaction.message.guild) return;

                    if(reaction.message.channel.id == CanalAnunc ){
                        if(reaction.emoji.name === Emoji ){
                            await reaction.message.guild.members.cache.get(user.id).roles.remove(RoleVotar);
                                for (let i = 0; i < VectUsrRol.length; i++) {
                                    if(VectUsrRol == user.id){
                                        VectUsrRol.splice(i,1);
                                    }
                                }
                        }
                } else {return;}
            });
        //#endregion
        
        setTimeout(function () {
            let Iduser ;
            for (let i = 0; i < VectUsrRol.length; i++) {
                Iduser =  msg.guild.members.cache.get(VectUsrRol[i]);
                Iduser.roles.remove(RoleVotar);
            }
            console.log("Todos los que estuvieron en la votación: \n",VectUsrRol);
            console.log("Se terminó la votación");
        }, ms(args[0]));

            function EmbledCreated() {
                var Embled = new Discord.MessageEmbed()
                .setColor('#56B6D7')
                .setTitle('Votaciones')
                .setDescription('Reaccioná para tener el rol')
                .setImage('https://i2.wp.com/www.romaimperial.com/imagenes/Senado-Romano.jpg')
                return Embled;
            }
        }
}