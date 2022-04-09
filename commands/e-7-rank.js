var MySQL = require('../a_modulos/mysql');
var Emblema = require('../a_modulos/x-Emdeds');

 module.exports  =  {
    name : "e-rank",
    Descrip : "Da las estadisticas del server ",
    aliases : ["rank","st","est","estadisticas","e-rank"],
      async execute (client,msg,args,Discord)  {
        let Res = await MySQL.Realizar_Query("select * from cuentas;");
        //let Output ="**Ranking**\n";
        let Output = " " ;

        Res.sort(function(a,b){
          //console.log("A :\n",a);
          //console.log("B :\n",b);
          //Los ordena de mayor a menor
          if(a.Billetera + a.Banco < b.Billetera + b.Banco ){
            return 1;
          }
          if(a.Billetera + a.Banco >  b.Billetera + b.Banco ){
            return -1;
          }
          return 0;
        });

        //console.log(Res);
        for (let i = 0; i < Res.length; i++) {
          Output +=`**${i+1}:** <@${Res[i].Id_usuario}> con ***$${Res[i].Billetera+Res[i].Banco}***\n`
        }
        msg.channel.send(Emblema.ShortEmbled("#3581C1","Ranking",Output,null));
        //console.log(Output);
        }
}

