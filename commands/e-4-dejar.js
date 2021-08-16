var MySQL = require('../a_modulos/mysql');

 module.exports  =  {
    name : "e-dejar",
    Descrip : "Dejas la plata en el banco",
    aliases : ["d","dejar","Dejar","depositar","depositar","dep"],
      async execute (client,msg,args,Discord)  {
       //console.log(msg.guild.ownerID);
       let Res = await MySQL.Realizar_Query("select * from cuentas;");

       let Mgsown = msg.author.id;
        //Mgsown.toString()
        if(!args[0]){
            for (let i = 0; i < Res.length; i++) {
                if(Res[i].Id_usuario === Mgsown) {
                    let MontoBanc = Res[i].Banco;
                    let MontoBille = Res[i].Billetera;
                    if (MontoBille<= 0) {return msg.reply(`No hay plata para depositar`); }
                   // console.log(MontoBille)
                    let MontoFinal = Number(MontoBanc) +Number(MontoBille);

                    await MySQL.Realizar_Query(`update cuentas set Billetera = 0 where Id_usuario =  ${Res[i].Id_usuario};`);  
                    await MySQL.Realizar_Query(`update cuentas set Banco = ${MontoFinal} where Id_usuario =  ${Res[i].Id_usuario};`);  

                    return msg.reply(`Se han depositado $${MontoBille}`);
                }
            }
        }
            if(isNaN(args[0])) return msg.reply(`No ingresaste un número duro`);
            if(args[0] <= 0 || args[0] < 1 ) return msg.reply(`Estas bien duro che `);

        if(args[0]) {
                console.log("args[0]");
                for (let i = 0; i < Res.length; i++) {
                    if(Res[i].Id_usuario === Mgsown) {
                        let MontoBanc = Res[i].Banco;
                        let MontoBille = Res[i].Billetera;

                        if (MontoBille <= 0) {return msg.reply(`No hay plata para depositar`); }
                       // console.log(MontoBille)
                       if((args[0]) >  Number(MontoBille) ){return msg.reply(`Solo podes depositar $${MontoBille}`);}
                       
                       let MontoDesc = Number(MontoBille) - Number(args[0]);
                       let MontoFinal = Number(MontoBanc) + Number(args[0]);

                        await MySQL.Realizar_Query(`update cuentas set Billetera = ${MontoDesc} where Id_usuario =  ${Res[i].Id_usuario};`);  
                        await MySQL.Realizar_Query(`update cuentas set Banco = ${MontoFinal} where Id_usuario =  ${Res[i].Id_usuario};`);  
    
                        return msg.reply(`Se han depositado $${args[0]}`);
                    }
                }
        }
            msg.reply(`No se ha podido realizar el pago`);
        }
}

