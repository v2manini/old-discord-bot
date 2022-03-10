var MySQL = require('../a_modulos/mysql');
var Emblema = require('../a_modulos/x-Emdeds');
 module.exports  =  {
    name : "e-rob",
    Descrip : "Le robas a otro tipo",
    aliases : ["e-rob","rob","asal","robar"],
        async execute (client,msg,args,Discord)  {
          //Falta terminar
          if(!args[0]) return msg.reply(Emblema.ShortEmbled("#C13535","Robo",`No pusiste a quien le vas a robar`,null)); 

          let Mgsown = msg.author.id;
          let target = msg.mentions.users.first().id; 

          if(target== Mgsown) return msg.channel.send(Emblema.ShortEmbled("#C13535","Robo",`No te podes robar a vos mismo`,null)); 
          
          let Por =  Math.floor(Math.random() * (21 - 1)) + 1;
          let Fallar =  Math.floor(Math.random() * (11 - 0)) + 0;
          let Res = await MySQL.Realizar_Query("select * from cuentas;");

          let Des;
          let InAut;
          let InTarg;

        /*    
          console.log("Porcentaje :",Por);
          console.log("Fallo :",Fallar);
          console.log("Tabla con datos");
          console.table(Res);
        */

          Res.forEach(function(e,i) {
            if(e.Id_usuario == target){
              InTarg = i;
            } 
            if(e.Id_usuario == Mgsown){
              InAut = i;
            }
          });

          if(!InTarg || !InAut){
            return msg.channel.send(`No se encontró a la persona`);  
          } else{
            Steal(InTarg,InAut);
          };

          async function Steal(Index,Index2) {  // Index = index del objetivo e Index2 = index del autor del mensaje  
            if(Fallar < 6){
              Des = Math.round(Res[Index2].Banco *(Por/100));
              Des = Res[Index2].Banco - Des;
            // console.log("Des final",Des);

              await MySQL.Realizar_Query(`update cuentas set Banco = ${Des} where Id_usuario =  ${Mgsown};`);  
              //return msg.channel.send(`Fuiste pollo y ahora te van a sacar el **${Por}%**`);  
              return msg.channel.send(Emblema.ShortEmbled("#C13535","Robo",`Fuiste pollo y ahora te van a sacar el **${Por}%**`,null));

            }
              if(Res[Index].Billetera <= 0){
                //return msg.channel.send(`No hay nada para robar`); 
                return msg.channel.send(Emblema.ShortEmbled("#C13535","Robo",`No hay nada para robar`,null)); 

              }
              Des = Math.round(Res[Index2].Banco *(Por/100));
              await MySQL.Realizar_Query(`update cuentas set Billetera = ${Res[Index].Billetera -Des} where Id_usuario =  ${target};`);  
              await MySQL.Realizar_Query(`update cuentas set Billetera = ${Res[Index2].Billetera + Des} where Id_usuario =  ${Mgsown};`);  
              //msg.channel.send(`<@${Mgsown}> le han robado **$${Des}** a <@${target}>`); 
              msg.channel.send(Emblema.ShortEmbled("#36C135","Robo",`<@${Mgsown}> le ha robado **$${Des}** a <@${target}>`,null));
          };
        
        }
}

