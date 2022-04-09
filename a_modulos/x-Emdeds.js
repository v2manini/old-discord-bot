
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

function ShortEmbled(Color,Title,Description,Image) {
	var Embled = new Discord.MessageEmbed()
	.setColor(Color)
	.setTitle(Title)
	.setDescription(Description)
	.setImage(Image)
	return Embled;
}

function FieldsEmbled(Color,Title,Field) {
    const newEmbled = new Discord.MessageEmbed()
    .setColor(Color)
    .setTitle(Title)
    .addFields(Field)
    return newEmbled
}
function FullEmbled(Color,Title,Url,AutorName,AutorIconURL,AutorURL,Descrip,ThumbnailUrl,ObjFields,Field,FieldValue,Image,FooterText,FooterUrl) {
    const newEmbled = new Discord.MessageEmbed()
	.setColor(Color)
	.setTitle(Title)
	.setURL(Url)
	.setAuthor( AutorName, AutorIconURL, AutorURL)
	.setDescription(Descrip)
	.setThumbnail(ThumbnailUrl)
	/*.addFields(
		{ name: 'Regular field title', value: 'Some value here' },
		{ name: '\u200B', value: '\u200B' },
		{ name: 'Inline field title', value: 'Some value here', inline: true },
		{ name: 'Inline field title', value: 'Some value here', inline: true },
	)*/
	.addFields(ObjFields)
	.addField(Field, FieldValue, true)
	.setImage(Image)
	.setTimestamp()
	.setFooter(FooterText,FooterUrl )
	return newEmbled;
}

module.exports = {ShortEmbled,FieldsEmbled,FullEmbled}