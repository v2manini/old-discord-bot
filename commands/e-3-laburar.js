var MySQL = require('../a_modulos/mysql');

 module.exports  =  {
    name : "e-laburar",
    Descrip : "Cuando trabajas te da plata",
    aliases : ["laburar","work","w","l"],
      async execute (client,msg,args,Discord)  {
       //console.log(msg.guild.ownerID);
       let Res = await MySQL.Realizar_Query("select * from cuentas;");

       let Mgsown = msg.author.id;
       Mgsown.toString()

       let min = 16 ;
       let max = 45 ;
       let Monto = (Math.random() * (max - min) + min);
       Monto = Math.round(Monto);

        for (let i = 0; i < Res.length; i++) {
                if(Res[i].Id_usuario === Mgsown) {
                    let MontoAct = Res[i].Billetera;
                    //console.log("Monto Actual: ",Res);
                    let MontoFinal = Number(MontoAct) +Number(Monto);
                    //---console.log("Monto final: ",MontoFinal);
                    await MySQL.Realizar_Query(`update cuentas set Billetera = ${MontoFinal} where Id_usuario =  ${Res[i].Id_usuario};`);  
                   return msg.reply(`Tu pago es de **$${Monto}**`);
                }
            }
            msg.reply(`No se ha podido realizar el pago`);
        }
}

