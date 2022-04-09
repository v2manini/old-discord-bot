var Emblema = require('../a_modulos/x-Emdeds');
module.exports = {
    name : "hola",
    Descrip : "Saluda",
    aliases : ["hola","h","test","te","t"],
    execute (client,msg,args,Discord) {

 
    //#region Msg pero en otros canales
        //console.log("msg.channel: ", msg.channel);
        //msg.channel.send(`https://tenor.com/view/explosion-happy-gif-14842488`) Manda un mensaje al canal acual 
        //let canal =  client.channels.cache.find(channel => channel.name === channelName); // Metodo uno para encontrar el canal 

        let canal =  client.channels.cache.get("854118658527592468"); // Metodo para mandar un mensaje a otro canal 
        //canal.send(`https://tenor.com/view/kekw-gif-21672467`);
        
        msg.channel.send("Que hola sos \n XD ?");
    //#endregion
    
    //msg.reply(`https://tenor.com/view/explosion-happy-gif-14842488`)

    //#region Prueba de Trenes

        let emoji_1 = "🚂";
        let emoji_2 = "🚃";

       let Mensage =  msg.channel.send(`** **${emoji_1}` );
     
      /* 
      let cant = 10;
       var xd = 0;
       let text ;

       try {
           for (let i = 0; i <= cant -1; i++) {
                Mensage.then((msgF) => {
                    setTimeout(() => {
                        if (i == 0) {text = emoji_1 +" "+ emoji_2 };
                        msgF.edit (`** ** ${text}`);   
                        text +=` ${emoji_2}`;
                        if(i >= cant/2 ) {
                            xd++;
                            text.splice(0,-(xd));
                            msgF.edit (`** ** ${text}`);  
                        }
                    }, 1000);
                });
           }     
       } catch (error) {
           console.log("Error :",error );
       }  
       */

    //#endregion
    
    //#region Tomar todos los mensajes de un canal
        let IdCanald = "854118658527592468";
        let canal25 = client.channels.cache.get(IdCanald); ;
        let MaxMesg = 1;
        let MesgV = []
        canal25.messages.fetch({ limit: MaxMesg }).then(messages => {
            console.log(`Received ${messages.size} messages`);

            //Iterate through the messages here with the variable "messages".
            messages.forEach(message => 
                MesgV.push(message.content)
            );      
            console.log(MesgV);
        });
    //#endregion

    //#region Emblemas
    let Descripc = `Descrip\r\nHola\r\n\r\nAAA`;

    msg.channel.send(Emblema.ShortEmbled("#C13535","Titulo",Descripc,null));
    //#endregion
    }
}