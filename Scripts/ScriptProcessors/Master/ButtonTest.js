Content.makeFrontInterface(500, 500);
const var btnButton = Content.addButton("btnButton", 10, 10);
btnButton.set("width", 30);
btnButton.set("height", btnButton.get("width"));
const var btnButtonLaf = Content.createLocalLookAndFeel();
btnButton.setLocalLookAndFeel(btnButtonLaf);
btnButtonLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare area.
	var Area = [obj.area[0] + 2.5, obj.area[1] + 2.5, obj.area[2] - 5, obj.area[3] - 5];

	// Draw shadow.
	var ShadowPath = Content.createPath();
	ShadowPath.addRoundedRectangle(obj.area, 5);
	g.drawDropShadowFromPath(ShadowPath, Area, Colours.withAlpha(Colours.black, 0.25), 5, [0, 0]);
	
	// Draw button bg.
	g.setColour(Colours.withAlpha(0xcecece, 0.20));
	g.fillRoundedRectangle(Area, 5);
	
});








function onNoteOn()
{
	
}
 function onNoteOff()
{
	
}
 function onController()
{
	
}
 function onTimer()
{
	
}
 function onControl(number, value)
{
	
}
 