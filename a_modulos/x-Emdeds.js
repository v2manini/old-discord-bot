
const Discord = require("discord.js");

/*
function CreateDiscordEmbled(color,titulo,url,autor,desc,Thumbnail,Image,setFooter) {
---------------------

    var Embled = new Discord.MessageEmbed()
	.setColor('#0099ff')
	.setTitle('Some title')
	.setURL('https://discord.js.org/')
	.setAuthor('Some name', 'https://i.imgur.com/AfFp7pu.png', 'https://discord.js.org')
	.setDescription('Some description here')
	.setThumbnail('https://i.imgur.com/AfFp7pu.png')
	.addFields(
		{ name: 'Regular field title', value: 'Some value here' },
		{ name: '\u200B', value: '\u200B' },
		{ name: 'Inline field title', value: 'Some value here', inline: true },
		{ name: 'Inline field title', value: 'Some value here', inline: true },
	)
	.addField('Inline field title', 'Some value here', true)
	.setImage('https://i.imgur.com/AfFp7pu.png')
	.setTimestamp()
	.setFooter('Some footer text here', 'https://i.imgur.com/AfFp7pu.png');
---------------------
    return Embled;
}

exports.CreateDiscordEmbled = CreateDiscordEmbled;
*/

function ShortEmbled() {
	var Embled = new Discord.MessageEmbed()
	.setColor('#56B6D7')
	.setTitle('Votaciones')
	.setDescription('Reaccioná para tener el rol')
	.setImage('https://i2.wp.com/www.romaimperial.com/imagenes/Senado-Romano.jpg')
	return Embled;
}

