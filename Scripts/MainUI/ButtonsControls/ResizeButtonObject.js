// Old shit-code... Old non actually idea!


/*
// Create Laf object and start draw.
const var btnResizeButtonLaf = Content.createLocalLookAndFeel();
btnResizeButtonLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare areas.
	var Area = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
	var resizeIconWH = 24;
	var resizeIconXY = resizeIconWH / 2;
	var PathArea = [obj.area[0] + resizeIconXY, obj.area[1] + resizeIconXY, obj.area[2] - resizeIconWH, obj.area[3] - resizeIconWH];

	// Declare shadow path.
	var ShadowPath = Content.createPath();
	ShadowPath.addRoundedRectangle(obj.area, 5);
	
	// Draw shadow.
	g.drawDropShadowFromPath(ShadowPath, Area, Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
	
	if (obj.value == false)
	{
	
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xcecece, 0.50));
		g.fillRoundedRectangle(Area, 5);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(pathData, PathArea);
	}
	
	if (obj.over && obj.value == false)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xcecece, 0.25));
		g.fillRoundedRectangle(Area, 5);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.55));
		g.fillPath(pathData, PathArea);
	}
	
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xcecece, 0.70));
		g.fillRoundedRectangle(Area, 5);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.70));
		g.fillPath(pathData, PathArea);
	}
	
	if (obj.over && obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xcecece, 0.25));
		g.fillRoundedRectangle(Area, 5);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.55));
		g.fillPath(pathData, PathArea);
	}
	
});

btnResizeButton.setLocalLookAndFeel(btnResizeButtonLaf);


*/





