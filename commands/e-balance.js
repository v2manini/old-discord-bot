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
        //-----console.log(Mgsown);
        console.log(Res);
            for (let i = 0; i < Res.length; i++) {
                if(Res[i].Id_usuario === Mgsown) {
                    const newEmbled = new Discord.MessageEmbed()
                    .setColor('#9CCF9C')
                    .setTitle(`**Balance de la cuenta**`)
                    .addFields(
                        { name: `** **`, value: `<@${Mgsown}>` },
                        { name: 'Billetera', value: `$ ${Res[i].Billetera}`, inline: true },
                        { name: 'Banco', value: `$ ${Res[i].Banco}`, inline: true },
                        { name: 'Deuda', value: `$ ${Res[i].deuda}`, inline: true },
                    )
                    msg.channel.send(newEmbled);   
                }
            }   
        }
}

