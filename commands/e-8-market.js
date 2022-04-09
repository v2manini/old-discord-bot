var MySQL = require('../a_modulos/mysql');
var Emblema = require('../a_modulos/x-Emdeds');

 module.exports  =  {
    name : "e-market",
    Descrip : "Muestra todos los productos del Mercado",
    aliases : ["e-market","mercado","mar","mer"],
      async execute (client,msg,args,Discord)  {
        //Fala terminar
        let Res = await MySQL.Realizar_Query("select * from mercado;");
        t= "";
        console.table(Res);
       for (let i = 0; i < Res.length; i++) {
          t += `\`${i+1}:\` ***Producto:*** \`${Res[i].nombre}\` ***Cantidad:*** ${Res[i].cantidad} ***Valor:*** ${Res[i].valor}\r\n ***Propietario:*** <@${Res[i].id_propetario}>\r\n**ID:** ${Res[i].id}\r\n`;
        }
        msg.channel.send(Emblema.ShortEmbled("#3577C1","Mercado",t,null));  

      }
}

