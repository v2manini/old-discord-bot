var MySQL = require('../a_modulos/mysql');

 module.exports  =  {
    name : "e-Sacar",
    Descrip : "Sacas  la plata en el banco",
    aliases : ["s","sacar","Sacar","withdraw","wd"],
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
                    if (MontoBanc<= 0) {return msg.reply(`No hay plata para Sacar`); }
                   // console.log(MontoBille)
                    let MontoFinal = Number(MontoBanc) +Number(MontoBille);

                    await MySQL.Realizar_Query(`update cuentas set Billetera = ${MontoFinal} where Id_usuario =  ${Res[i].Id_usuario};`);  
                    await MySQL.Realizar_Query(`update cuentas set Banco = 0 where Id_usuario =  ${Res[i].Id_usuario};`);  

                    return msg.reply(`Se han sacado $${MontoBanc}`);
                }
            }
        }
            if(isNaN(args[0])) return msg.reply(`No ingresaste un número duro`);
            if(args[0] <= 0 || args[0] < 1) return msg.reply(`Estas bien duro che `);

            if(args[0]) {
                console.log("args[0]");
                for (let i = 0; i < Res.length; i++) {
                    if(Res[i].Id_usuario === Mgsown) {

                        let MontoBanc = Res[i].Banco;
                        let MontoBille = Res[i].Billetera;
                        console.log("MontoBille: ",MontoBille)
                        if (MontoBanc <= 0) {return msg.reply(`No hay plata para Sacar`); }
                       // console.log(MontoBille)
                       if((args[0]) >  Number(MontoBanc) ){return msg.reply(`Solo podes Sacar $${MontoBanc}`);}
                       let MontoDesc = Number(MontoBanc) - args[0];
                       let MontoFinal = Number(args[0]) + Number(MontoBille);

                       //console.log("MontoDesc: ",MontoDesc);
                       //console.log("MontoFinal: ",MontoFinal);

                       await MySQL.Realizar_Query(`update cuentas set Billetera = ${MontoFinal} where Id_usuario =  ${Res[i].Id_usuario};`);  
                       await MySQL.Realizar_Query(`update cuentas set Banco = ${MontoDesc} where Id_usuario =  ${Res[i].Id_usuario};`);  
                       
    
                        return msg.reply(`Se han sacado $${args[0]}`);
                    }
                }
            }
            msg.reply(`No se ha podido realizar la operación`);
        }
}

