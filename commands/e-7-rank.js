var MySQL = require('../a_modulos/mysql');

 module.exports  =  {
    name : "e-rank",
    Descrip : "Da las estadisticas del server ",
    aliases : ["rank","st","est","estadisticas","e-rank"],
      async execute (client,msg,args,Discord)  {
        let Res = await MySQL.Realizar_Query("select * from cuentas;");
        console.table(Res);

       /* 
       for (let i = 0; i < Res.length; i++) {
            if(Res[i].Id_usuario === Mgsown) {
                Number(Res[i].Banco) + Number(Res[i].Billetera);

                
            }
        }
        */
        //msg.reply(`https://tenor.com/view/explosion-happy-gif-14842488`)
        }
}

