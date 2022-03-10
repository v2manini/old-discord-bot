var MySQL = require('../a_modulos/mysql');

 module.exports  =  {
    name : "e-balance",
    Descrip : "Muestra el estado de la cuenta",
    aliases : ["balance","Balance","b"],
      async execute (client,msg,args,Discord)  {
       //console.log(msg.guild.ownerID);
       let Mgsown = msg.author.id;
       Mgsown.toString()
       
       let Res = await MySQL.Realizar_Query("select * from cuentas;");
        //console.log(Mgsown); Muestra la id del autor 
        //console.table(Res); Muestra la tabla 
            if(!args[0]){
                for (let i = 0; i < Res.length; i++) {
                    if(Res[i].Id_usuario === Mgsown){
                        return msg.channel.send(Embled(Res,i,Discord));    
                    } 
                }  
            }
            let target = msg.mentions.users.first();
                for (let i = 0; i < Res.length; i++) {
                    if(Res[i].Id_usuario === target.id){
                     return  msg.channel.send(Embled(Res,i,Discord));   
                } 
        }         
        msg.reply(`No se ha podido encontrar al usuario`);      
    }
}

function Embled(Res,i,Discord) {
    const newEmbled = new Discord.MessageEmbed()
    .setColor('#36C135')
    .setTitle(`**Balance de la cuenta**`)
    .addFields(
    { name: `** **`, value: `<@${Res[i].Id_usuario}>` },
    { name: 'Billetera', value: `$ ${Res[i].Billetera}`, inline: true },
    { name: 'Banco', value: `$ ${Res[i].Banco}`, inline: true },
    //{ name: 'Deuda', value: `$ ${Res[i].deuda}`, inline: true },
    )
    //msg.channel.send(newEmbled);
    return newEmbled
}

