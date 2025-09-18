var Emblema = require('../a_modulos/x-Emdeds');
var MySQL = require('../a_modulos/mysql');
module.exports = {
    name : "get-msg",
    Descrip : "Recolecta los mensajes de un canal",
    aliases : ["msgC","msgCount","msgc"],
    execute (client,msg,args,Discord) {

        //console.log("args[0] = ",args[0]);
        //args[0] = canal
        //args[1] = cant
        //console.log(client.channels.cache.get("854118658527592468"));
        if(!args[0] || (!args[0].startsWith("<#") && !args[0].endsWith(">"))) return msg.reply("No ingresaste bien el nombre del canal");
        if(!args[1] || isNaN(args[1])) return msg.reply("Tenes que ingresar un número válido");
            args[0] = args[0].replace(">","");
            args[0] = args[0].replace("<#","");

            const IdCanald = args[0];
            //const IdCanald = "854118658527592468";
            //const MaxMesg = 1;
            const Canal = client.channels.cache.get(IdCanald); 
            const MaxMesg = args[1];
            let MesgV = [];

            Canal.messages.fetch({ limit: MaxMesg }).then(messages => { //Pone toma como max y pone los msg en un vector 
                console.log(`Tenes ${messages.size} mensages`);
                //Iterate through the messages here with the variable "messages".
                messages.forEach(message => 
                    MesgV.push(message.content)
                );      
                console.table(MesgV);
            });
        }
}