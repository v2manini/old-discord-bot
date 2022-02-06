///var MySQL = require('../a_modulos/mysql');
var MySQL = require('../a_modulos/mysql');

 module.exports  =  {
    name : "crear-ac",
    Descrip : "Creas una cuenta en la DB",
    aliases : ["cc","crear-ac"],
      async execute (client,msg,args,Discord)  {
       //console.log(msg.guild.ownerID);
       let Mgsown = msg.author.id;
       Mgsown.toString()
       let Res = await MySQL.Realizar_Query("select * from cuentas;");
        //-----console.log(Mgsown);
        //console.table(Res);
          for (let i = 0; i < Res.length; i++) {
            if(Res[i].Id_usuario === Mgsown) {
              return msg.reply('Ya esta registrado');
            }
          }
            await MySQL.Realizar_Query(`insert into cuentas (Id_usuario) values (${Mgsown});`);
            msg.reply('Se registró correctamente');
        }
}

