/*
 *  Material Design theme for ruTorrent
 *  Based on "Oblivion" theme, by LesBleus
 *  Icons from "small-n-flat" pack by paomedia ( https://github.com/paomedia/small-n-flat )
 *  Author: Phlo
 */

TR_HEIGHT = 22

plugin.materialdesignAllDone = plugin.allDone;
plugin.allDone = function()
{
	plugin.materialdesignAllDone.call(this);
	$.each(["diskspace","quotaspace","cpuload"], function(ndx,name)
	{
		var plg = thePlugins.get(name);
		if(plg && plg.enabled)
		{
			// GitHub Dark: green while there is room, red when nearly full
			plg.prgStartColor = new RGBackground("#238636");
			plg.prgEndColor = new RGBackground("#da3633");
		}
	});
}

plugin.oldTableCreate = dxSTable.prototype.create;
dxSTable.prototype.create = function(ele, styles, aName)
{
	plugin.oldTableCreate.call(this, ele, styles, aName);
	// GitHub Dark: attention amber while downloading, success green when done
	this.prgStartColor = new RGBackground("#9e6a03");
	this.prgEndColor = new RGBackground("#238636");
}
