var MySQL = require('../a_modulos/mysql');
var Emblema = require('../a_modulos/x-Emdeds');

 module.exports  =  {
    name : "e-inventory",
    Descrip : "Muestra los objetos que poses",
    aliases : ["inventario","inventory","inv"],
      async execute (client,msg,args,Discord)  {
        //Fala terminar
        let Res = await MySQL.Realizar_Query("select * from Inventario;");
        let Mgsown = msg.author.id;
        //let Text = "Index   Producto   Canditidad   Propietario   Id\r\n";
        //let objAux;
        //console.log(Res[0]);
        //console.table(Res);

        if (!args[0]) {
          return MakeInv(Mgsown);
        } else{
          let target = msg.mentions.users.first();
           return MakeInv(target);
        }
             
          function MakeInv(Autor) {
            var filt = Res.filter(function(item){
              return item.Id_usuario == Autor;
            });
             
            if (filt.length == 0) {
              return msg.channel.send(Emblema.ShortEmbled("#C13535","Inventario","No hay nada en el inventario",null));
            } else{
              //console.table(Vect);
              Output(filt);
            }
          }
            function Output(filt) {
              //console.table(filt)
              let t ="";
              for (let i = 0; i < filt.length; i++) {
                t += `\`${i+1}:\` ***Producto:*** \`${filt[i].producto}\` ***Cantidad:*** ${filt[i].cant}\r\n ***Propietario:*** <@${filt[i].Id_usuario}>\r\n**ID:** ${filt[i].id}\r\n\r\n`;
              }
              return msg.channel.send(Emblema.ShortEmbled("#3577C1","Inventario",t,null));       
            }
        
        // msg.channel.send(`Funca mar`);  
      }
}

