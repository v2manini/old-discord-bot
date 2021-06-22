module.exports = function (Discord,client,msg) {
    const Pref ="-r ";
    if (!msg.content.startsWith(Pref)||msg.author.bot) return;
    
    const args = msg.content.slice(Pref.length).split(/ +/);
    const cmd = args.shift().toLocaleLowerCase();

    const command = client.commands.get(cmd);
    if(command) command.execute(client,msg,args,Discord)
}