// Init

// Create main settings panel.
const var pnlMainSettingsPanel = Content.addPanel("pnlMainSettingsPanel", 220 - 5, 55 - 5);
pnlMainSettingsPanel.set("width", 360 + 10);
pnlMainSettingsPanel.set("height", 250 + 10);
pnlMainSettingsPanel.set("visible", false);

// Create sub-panel settings header.
const var mainSettingsHeader = Content.addPanel("mainSettingsHeader", 5, 5);
mainSettingsHeader.set("width", 350 + 10);
mainSettingsHeader.set("height", 41 + 10);

// "Close" button.
const var btnMainSettingsHeaderClose = Content.addButton("btnMainSettingsHeaderClose", 333 + 5, 3 + 5);
btnMainSettingsHeaderClose.set("width", 14);
btnMainSettingsHeaderClose.set("height", btnMainSettingsHeaderClose.get("width"));
const var btnMainSettingsHeaderCloseLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderClose.setLocalLookAndFeel(btnMainSettingsHeaderCloseLaf);
btnMainSettingsHeaderClose.set("radioGroup", 0);
btnMainSettingsHeaderClose.set("isMomentary", true);
btnMainSettingsHeaderClose.set("defaultValue", 0);

// "Interface" button.
const var btnMainSettingsHeaderInterface = Content.addButton("btnMainSettingsHeaderInterface", 89 + 5, 24 + 5);
btnMainSettingsHeaderInterface.set("width", 40);
btnMainSettingsHeaderInterface.set("height", 14);
const var btnMainSettingsHeaderInterfaceLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderInterface.setLocalLookAndFeel(btnMainSettingsHeaderInterfaceLaf);
btnMainSettingsHeaderInterface.set("radioGroup", 1);
btnMainSettingsHeaderInterface.set("isMomentary", false);
btnMainSettingsHeaderInterface.set("defaultValue", 1);

// "Engine" button.
const var btnMainSettingsHeaderEngine = Content.addButton("btnMainSettingsHeaderEngine", 133 + 5, 24 + 5);
btnMainSettingsHeaderEngine.set("width", 40);
btnMainSettingsHeaderEngine.set("height", 14);
const var btnMainSettingsHeaderEngineLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderEngine.setLocalLookAndFeel(btnMainSettingsHeaderEngineLaf);
btnMainSettingsHeaderEngine.set("radioGroup", 1);
btnMainSettingsHeaderEngine.set("isMomentary", false);

// "Data" button.
const var btnMainSettingsHeaderData = Content.addButton("btnMainSettingsHeaderData", 177 + 5, 24 + 5);
btnMainSettingsHeaderData.set("width", 40);
btnMainSettingsHeaderData.set("height", 14);
const var btnMainSettingsHeaderDataLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderData.setLocalLookAndFeel(btnMainSettingsHeaderDataLaf);
btnMainSettingsHeaderData.set("radioGroup", 1);
btnMainSettingsHeaderData.set("isMomentary", false);

// "Other" button.
const var btnMainSettingsHeaderOther = Content.addButton("btnMainSettingsHeaderOther", 221 + 5, 24 + 5);
btnMainSettingsHeaderOther.set("width", 40);
btnMainSettingsHeaderOther.set("height", 14);
const var btnMainSettingsHeaderOtherLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderOther.setLocalLookAndFeel(btnMainSettingsHeaderOtherLaf);
btnMainSettingsHeaderOther.set("radioGroup", 1);
btnMainSettingsHeaderOther.set("isMomentary", false);

// Declare "Interface" settings panel.
const var pnlMainInterfaceSettings = Content.addPanel("pnlMainInterfaceSettings", 0 + 5, 51);
pnlMainInterfaceSettings.set("width", 350 + 10);
pnlMainInterfaceSettings.set("height", 194 + 10);
pnlMainInterfaceSettings.set("visible", true);

// Declare "Engine" settings panel.
const var pnlMainEngineSettings = Content.addPanel("pnlMainEngineSettings", 0 + 5, 51);
pnlMainEngineSettings.set("width", 350 + 10);
pnlMainEngineSettings.set("height", 194 + 10);
pnlMainEngineSettings.set("visible", false);

// Declare "Data" settings panel.
const var pnlMainDataSettings = Content.addPanel("pnlMainDataSettings", 0 + 5, 51);
pnlMainDataSettings.set("width", 350 + 10);
pnlMainDataSettings.set("height", 194 + 10);
pnlMainDataSettings.set("visible", false);

// Declare "Other" settings panel.
const var pnlMainOtherSettings = Content.addPanel("pnlMainOtherSettings", 0 + 5, 51);
pnlMainOtherSettings.set("width", 350 + 10);
pnlMainOtherSettings.set("height", 194 + 10);
pnlMainOtherSettings.set("visible", false);

// Create main settings Paint routine object.
pnlMainSettingsPanel.setPaintRoutine(function(g)
{
	
	// Declare assistant variables.
	var mainSettingsPaneelCornersData = 10;
	var mainSettingsPanelBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainSettingsPanelShadowsRadius = 2;
	
	// Draw shadows.
	var mainSettingsPanelShadowArea = Content.createPath();
	mainSettingsPanelShadowArea.addRoundedRectangle(mainSettingsPanelBgArea, mainSettingsPaneelCornersData);
	g.drawDropShadowFromPath(mainSettingsPanelShadowArea, mainSettingsPanelBgArea, Colours.withAlpha(0x000000, 0.25), mainSettingsPanelShadowsRadius, [0, 0]);
	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainSettingsPanelBgArea, mainSettingsPaneelCornersData);
	
});

// Create sub-panel settings header Paint routine object.
mainSettingsHeader.setPaintRoutine(function(g)
{

 	// Declare assistant variables.
 	var mainSettingsHeaderCornersData = 5;
 	var mainSettingsHeaderBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
 	var mainSettingsHeaderShadowsRadius = 2;
 	
 	// Draw shadows.
 	var mainSettingsHeaderShadowArea = Content.createPath();
	mainSettingsHeaderShadowArea.addRoundedRectangle(mainSettingsHeaderBgArea, mainSettingsHeaderCornersData);
	g.drawDropShadowFromPath(mainSettingsHeaderShadowArea, mainSettingsHeaderBgArea, Colours.withAlpha(0x000000, 0.25), mainSettingsHeaderShadowsRadius, [0, 0]);
	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainSettingsHeaderBgArea, mainSettingsHeaderCornersData);
 	
 	// Draw settings title.
 	var mainSettingsHeaderTitleArea = [145 + 5, 3 + 5, 60, 14];
 	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
 	g.fillRoundedRectangle(mainSettingsHeaderTitleArea, 5);
 	g.setColour(Colours.withAlpha(0x000000, 0.80));
 	g.setFont("Rajdhani", 13);
 	g.drawAlignedText("Settings", mainSettingsHeaderTitleArea, "centred");
 	
 	// Draw separator.
 	var maintSettingsHeaderSeparatorLineArea = [3 + 5, 20 + 5, 344, 1];
 	g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
 	g.fillRoundedRectangle(maintSettingsHeaderSeparatorLineArea, 0.50);
 	
});


// Draw Close button.
btnMainSettingsHeaderCloseLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderCloseIconArea = [obj.area[0] + 4, obj.area[1] + 4, obj.area[2] - 8, obj.area[3] - 8];
	var mainSettingsHeaderClosePath = Content.createPath(); // Icon from Phosphoricons. Icon Name: x. Icon Settings: 32px, Regular, #000000.
	mainSettingsHeaderClosePath.loadFromData([110,109,117,151,68,68,38,105,209,67,108,117,151,68,68,38,105,209,67,108,208,178,68,68,172,162,209,67,108,180,204,68,68,220,222,209,67,108,14,229,68,68,142,29,210,67,108,206,251,68,68,156,94,210,67,108,232,16,69,68,220,161,210,67,108,76,36,69,68,34,231,
	210,67,108,240,53,69,68,66,46,211,67,108,198,69,69,68,16,119,211,67,108,198,83,69,68,90,193,211,67,108,230,95,69,68,242,12,212,67,108,30,106,69,68,170,89,212,67,108,104,114,69,68,78,167,212,67,108,192,120,69,68,174,245,212,67,108,31,125,69,68,150,68,
	213,67,108,132,127,69,68,212,147,213,67,108,238,127,69,68,56,227,213,67,108,92,126,69,68,140,50,214,67,108,206,122,69,68,158,129,214,67,108,72,117,69,68,62,208,214,67,108,205,109,69,68,54,30,215,67,108,98,100,69,68,84,107,215,67,108,11,89,69,68,108,183,
	215,67,108,210,75,69,68,70,2,216,67,108,190,60,69,68,184,75,216,67,108,218,43,69,68,142,147,216,67,108,46,25,69,68,160,217,216,67,108,202,4,69,68,188,29,217,67,108,183,238,68,68,186,95,217,67,108,6,215,68,68,108,159,217,67,108,196,189,68,68,172,220,217,
	67,108,3,163,68,68,82,23,218,67,108,211,134,68,68,56,79,218,67,108,70,105,68,68,60,132,218,67,108,112,74,68,68,60,182,218,67,108,100,42,68,68,22,229,218,67,108,55,9,68,68,172,16,219,67,108,253,230,67,68,228,56,219,67,108,204,195,67,68,162,93,219,67,108,
	189,159,67,68,208,126,219,67,108,228,122,67,68,90,156,219,67,108,90,85,67,68,42,182,219,67,108,56,47,67,68,50,204,219,67,108,148,8,67,68,100,222,219,67,108,136,225,66,68,178,236,219,67,108,45,186,66,68,22,247,219,67,108,156,146,66,68,134,253,219,67,108,
	239,106,66,68,0,0,220,67,108,63,67,66,68,130,254,219,67,108,165,27,66,68,12,249,219,67,108,58,244,65,68,164,239,219,67,108,25,205,65,68,76,226,219,67,108,89,166,65,68,18,209,219,67,108,20,128,65,68,252,187,219,67,108,98,90,65,68,26,163,219,67,108,91,
	53,65,68,122,134,219,67,108,23,17,65,68,50,102,219,67,108,174,237,64,68,82,66,219,67,108,52,203,64,68,246,26,219,67,108,194,169,64,68,50,240,218,67,108,108,137,64,68,36,194,218,67,108,72,106,64,68,234,144,218,67,108,104,76,64,68,164,92,218,67,108,146,
	52,64,68,234,46,218,67,108,146,52,64,68,234,46,218,67,108,0,128,38,68,200,195,166,67,108,109,203,12,68,234,46,218,67,108,109,203,12,68,234,46,218,67,108,170,174,12,68,162,101,218,67,108,146,144,12,68,104,153,218,67,108,56,113,12,68,28,202,218,67,108,
	177,80,12,68,158,247,218,67,108,18,47,12,68,208,33,219,67,108,110,12,12,68,154,72,219,67,108,222,232,11,68,224,107,219,67,108,120,196,11,68,140,139,219,67,108,83,159,11,68,140,167,219,67,108,134,121,11,68,204,191,219,67,108,43,83,11,68,60,212,219,67,
	108,89,44,11,68,208,228,219,67,108,41,5,11,68,128,241,219,67,108,181,221,10,68,62,250,219,67,108,22,182,10,68,8,255,219,67,108,100,142,10,68,220,255,219,67,108,186,102,10,68,184,252,219,67,108,48,63,10,68,158,245,219,67,108,225,23,10,68,144,234,219,67,
	108,229,240,9,68,154,219,219,67,108,85,202,9,68,196,200,219,67,108,74,164,9,68,22,178,219,67,108,221,126,9,68,164,151,219,67,108,36,90,9,68,126,121,219,67,108,56,54,9,68,180,87,219,67,108,48,19,9,68,94,50,219,67,108,34,241,8,68,148,9,219,67,108,35,208,
	8,68,110,221,218,67,108,74,176,8,68,12,174,218,67,108,170,145,8,68,136,123,218,67,108,87,116,8,68,6,70,218,67,108,99,88,8,68,166,13,218,67,108,225,61,8,68,142,210,217,67,108,226,36,8,68,226,148,217,67,108,117,13,8,68,202,84,217,67,108,170,247,7,68,110,
	18,217,67,108,142,227,7,68,250,205,216,67,108,47,209,7,68,154,135,216,67,108,151,192,7,68,122,63,216,67,108,211,177,7,68,200,245,215,67,108,234,164,7,68,180,170,215,67,108,230,153,7,68,110,94,215,67,108,206,144,7,68,38,17,215,67,108,166,137,7,68,16,195,
	214,67,108,117,132,7,68,90,116,214,67,108,61,129,7,68,56,37,214,67,108,0,128,7,68,222,213,213,67,108,191,128,7,68,124,134,213,67,108,122,131,7,68,72,55,213,67,108,46,136,7,68,116,232,212,67,108,218,142,7,68,48,154,212,67,108,119,151,7,68,176,76,212,67,
	108,2,162,7,68,38,0,212,67,108,115,174,7,68,194,180,211,67,108,195,188,7,68,180,106,211,67,108,232,204,7,68,44,34,211,67,108,215,222,7,68,88,219,210,67,108,134,242,7,68,104,150,210,67,108,232,7,8,68,130,83,210,67,108,238,30,8,68,216,18,210,67,108,139,
	55,8,68,142,212,209,67,108,175,81,8,68,206,152,209,67,108,139,104,8,68,38,105,209,67,108,139,104,8,68,38,105,209,67,108,28,30,34,68,0,0,158,67,108,139,104,8,68,180,45,85,67,108,139,104,8,68,180,45,85,67,108,47,77,8,68,168,186,84,67,108,76,51,8,68,72,
	66,84,67,108,242,26,8,68,226,196,83,67,108,49,4,8,68,198,66,83,67,108,24,239,7,68,70,188,82,67,108,179,219,7,68,186,49,82,67,108,16,202,7,68,122,163,81,67,108,58,186,7,68,225,17,81,67,108,58,172,7,68,76,125,80,67,108,26,160,7,68,26,230,79,67,108,226,
	149,7,68,172,76,79,67,108,151,141,7,68,99,177,78,67,108,64,135,7,68,164,20,78,67,108,225,130,7,68,211,118,77,67,108,123,128,7,68,84,216,76,67,108,18,128,7,68,142,57,76,67,108,164,129,7,68,229,154,75,67,108,50,133,7,68,192,252,74,67,108,184,138,7,68,130,
	95,74,67,108,51,146,7,68,146,195,73,67,108,158,155,7,68,83,41,73,67,108,244,166,7,68,39,145,72,67,108,46,180,7,68,112,251,71,67,108,66,195,7,68,142,104,71,67,108,38,212,7,68,222,216,70,67,108,209,230,7,68,188,76,70,67,108,55,251,7,68,132,196,69,67,108,
	73,17,8,68,138,64,69,67,108,251,40,8,68,36,193,68,67,108,60,66,8,68,164,70,68,67,108,254,92,8,68,88,209,67,67,108,46,121,8,68,138,97,67,67,108,186,150,8,68,131,247,66,67,108,144,181,8,68,134,147,66,67,108,156,213,8,68,210,53,66,67,108,202,246,8,68,166,
	222,65,67,108,4,25,9,68,54,142,65,67,108,52,60,9,68,186,68,65,67,108,68,96,9,68,92,2,65,67,108,29,133,9,68,74,199,64,67,108,167,170,9,68,168,147,64,67,108,202,208,9,68,152,103,64,67,108,110,247,9,68,55,67,64,67,108,122,30,10,68,154,38,64,67,108,212,69,
	10,68,212,17,64,67,108,101,109,10,68,244,4,64,67,108,18,149,10,68,1,0,64,67,108,195,188,10,68,254,2,64,67,108,93,228,10,68,232,13,64,67,108,199,11,11,68,187,32,64,67,108,233,50,11,68,104,59,64,67,108,169,89,11,68,224,93,64,67,108,238,127,11,68,12,136,
	64,67,108,160,165,11,68,209,185,64,67,108,167,202,11,68,15,243,64,67,108,235,238,11,68,162,51,65,67,108,84,18,12,68,96,123,65,67,108,205,52,12,68,28,202,65,67,108,63,86,12,68,163,31,66,67,108,149,118,12,68,190,123,66,67,108,186,149,12,68,50,222,66,67,
	108,154,179,12,68,194,70,67,67,108,109,203,12,68,44,162,67,67,108,109,203,12,68,44,162,67,67,108,0,128,38,68,56,60,149,67,108,146,52,64,68,44,162,67,67,108,146,52,64,68,44,162,67,67,108,86,81,64,68,188,52,67,67,108,110,111,64,68,48,205,66,67,108,199,
	142,64,68,201,107,66,67,108,78,175,64,68,198,16,66,67,108,238,208,64,68,96,188,65,67,108,145,243,64,68,206,110,65,67,108,33,23,65,68,66,40,65,67,108,136,59,65,68,232,232,64,67,108,172,96,65,68,234,176,64,67,108,121,134,65,68,106,128,64,67,108,212,172,
	65,68,136,87,64,67,108,166,211,65,68,94,54,64,67,108,214,250,65,68,3,29,64,67,108,74,34,66,68,132,11,64,67,108,234,73,66,68,239,1,64,67,108,156,113,66,68,72,0,64,67,108,70,153,66,68,146,6,64,67,108,207,192,66,68,198,20,64,67,108,30,232,66,68,223,42,64,
	67,108,26,15,67,68,204,72,64,67,108,170,53,67,68,122,110,64,67,108,182,91,67,68,210,155,64,67,108,35,129,67,68,183,208,64,67,108,220,165,67,68,6,13,65,67,108,200,201,67,68,153,80,65,67,108,208,236,67,68,69,155,65,67,108,222,14,68,68,218,236,65,67,108,
	220,47,68,68,36,69,66,67,108,182,79,68,68,234,163,66,67,108,86,110,68,68,240,8,67,67,108,169,139,68,68,244,115,67,67,108,156,167,68,68,180,228,67,67,108,30,194,68,68,230,90,68,67,108,30,219,68,68,62,214,68,67,108,138,242,68,68,111,86,69,67,108,86,8,69,
	68,37,219,69,67,108,114,28,69,68,12,100,70,67,108,209,46,69,68,205,240,70,67,108,104,63,69,68,12,129,71,67,108,44,78,69,68,112,20,72,67,108,21,91,69,68,151,170,72,67,108,25,102,69,68,35,67,73,67,108,50,111,69,68,178,221,73,67,108,89,118,69,68,225,121,
	74,67,108,138,123,69,68,76,23,75,67,108,195,126,69,68,142,181,75,67,108,0,128,69,68,68,84,76,67,108,64,127,69,68,4,243,76,67,108,134,124,69,68,109,145,77,67,108,210,119,69,68,22,47,78,67,108,38,113,69,68,158,203,78,67,108,136,104,69,68,157,102,79,67,
	108,254,93,69,68,178,255,79,67,108,140,81,69,68,122,150,80,67,108,61,67,69,68,149,42,81,67,108,24,51,69,68,164,187,81,67,108,40,33,69,68,75,73,82,67,108,122,13,69,68,47,211,82,67,108,24,248,68,68,247,88,83,67,108,18,225,68,68,78,218,83,67,108,117,200,
	68,68,226,86,84,67,108,81,174,68,68,97,206,84,67,108,117,151,68,68,180,45,85,67,108,117,151,68,68,180,45,85,67,108,228,225,42,68,0,0,158,67,99,101,0,0]);
	
	if (!obj.down)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(mainSettingsHeaderClosePath, mainSettingsHeaderCloseIconArea);
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(mainSettingsHeaderClosePath, mainSettingsHeaderCloseIconArea);
	}
	
	// On button pressed.
	if (obj.down)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(mainSettingsHeaderClosePath, mainSettingsHeaderCloseIconArea);
	}
});


// Draw Interface button.
btnMainSettingsHeaderInterfaceLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderInterfaceCornerData = 3;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderInterfaceCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Interface", obj.area, "centred");
	}

	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderInterfaceCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Interface", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderInterfaceCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Interface", obj.area, "centred");
	}
});


// Draw Engine button.
btnMainSettingsHeaderEngineLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderEngineCornerData = 3;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderEngineCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Engine", obj.area, "centred");
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderEngineCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Engine", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderEngineCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Engine", obj.area, "centred");
	}
});


// Draw Data button.
btnMainSettingsHeaderDataLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderDataCornerData = 3;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderDataCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Data", obj.area, "centred");
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderDataCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Data", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderDataCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Data", obj.area, "centred");
	}
});


// Draw Other button.
btnMainSettingsHeaderOtherLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderOtherCornerData = 3;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderOtherCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Other", obj.area, "centred");
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderOtherCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Other", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderOtherCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Other", obj.area, "centred");
	}
});

// Draw Interface settings container panel.
pnlMainInterfaceSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainInterfaceSettingsCornersData = 5;
	var mainInterfaceSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainInterfaceSettingsShadowsRadius = 2;
	  	
	// Draw shadows.
	var mainInterfaceSettingsShadowArea = Content.createPath();
	mainInterfaceSettingsShadowArea.addRoundedRectangle(mainInterfaceSettingsBgArea, mainInterfaceSettingsCornersData);
	g.drawDropShadowFromPath(mainInterfaceSettingsShadowArea, mainInterfaceSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainInterfaceSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainInterfaceSettingsBgArea, mainInterfaceSettingsCornersData);
});

// Draw Engine settings container panel.
pnlMainEngineSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainEngineSettingsCornersData = 5;
	var mainEngineSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainEngineSettingsShadowsRadius = 2;
	  	
	// Draw shadows.
	var mainEngineSettingsShadowArea = Content.createPath();
	mainEngineSettingsShadowArea.addRoundedRectangle(mainEngineSettingsBgArea, mainEngineSettingsCornersData);
	g.drawDropShadowFromPath(mainEngineSettingsShadowArea, mainEngineSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainEngineSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainEngineSettingsBgArea, mainEngineSettingsCornersData);
});

// Draw Data settings container panel.
pnlMainDataSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainDataSettingsCornersData = 5;
	var mainDataSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainDataSettingsShadowsRadius = 2;
	  	
	// Draw shadows.
	var mainDataSettingsShadowArea = Content.createPath();
	mainDataSettingsShadowArea.addRoundedRectangle(mainDataSettingsBgArea, mainDataSettingsCornersData);
	g.drawDropShadowFromPath(mainDataSettingsShadowArea, mainDataSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainDataSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainDataSettingsBgArea, mainDataSettingsCornersData);
});

// Draw Other settings container panel.
pnlMainOtherSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainOtherSettingsCornersData = 5;
	var mainOtherSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainOtherSettingsShadowsRadius = 2;
	  	
	// Draw shadows.
	var mainOtherSettingsShadowArea = Content.createPath();
	mainOtherSettingsShadowArea.addRoundedRectangle(mainOtherSettingsBgArea, mainOtherSettingsCornersData);
	g.drawDropShadowFromPath(mainOtherSettingsShadowArea, mainOtherSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainOtherSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainOtherSettingsBgArea, mainOtherSettingsCornersData);
	
	
});

// On Close button.
inline function onbtnMainSettingsHeaderCloseControl(component, value)
{
	
	// Close settings if value abs.
	if (value)
	{
		pnlMainSettingsPanel.fadeComponent(false, animationFadeTime);
		btnSettingsObject.setValue(0);
	}
	
};
Content.getComponent("btnMainSettingsHeaderClose").setControlCallback(onbtnMainSettingsHeaderCloseControl);

// On Interface button.
inline function onbtnMainSettingsHeaderInterfaceControl(component, value)
{
	if (value)
	{
		local mainSettingsInterfaceSlaveComponents = [Content.getComponent("pnlMainEngineSettings"), Content.getComponent("pnlMainDataSettings"), Content.getComponent("pnlMainOtherSettings")];
		for (i = 0; i < mainSettingsInterfaceSlaveComponents.length; i++)
		{
			mainSettingsInterfaceSlaveComponents[i].set("visible", false);
		}
		pnlMainInterfaceSettings.set("visible", true);
	}
};
Content.getComponent("btnMainSettingsHeaderInterface").setControlCallback(onbtnMainSettingsHeaderInterfaceControl);

// On Engine button.
inline function onbtnMainSettingsHeaderEngineControl(component, value)
{
	if (value)
	{
		local mainSettingsEngineSlaveComponents = [Content.getComponent("pnlMainInterfaceSettings"), Content.getComponent("pnlMainDataSettings"), Content.getComponent("pnlMainOtherSettings")];
		for (i = 0; i < mainSettingsEngineSlaveComponents.length; i++)
		{
			mainSettingsEngineSlaveComponents[i].set("visible", false);
		}
		pnlMainEngineSettings.set("visible", true);
	}
};
Content.getComponent("btnMainSettingsHeaderEngine").setControlCallback(onbtnMainSettingsHeaderEngineControl);

// On Data button.
inline function onbtnMainSettingsHeaderDataControl(component, value)
{
	if (value)
	{
		local mainSettingsDataSlaveComponents = [Content.getComponent("pnlMainInterfaceSettings"), Content.getComponent("pnlMainEngineSettings"), Content.getComponent("pnlMainOtherSettings")];
		for (i = 0; i < mainSettingsDataSlaveComponents.length; i++)
		{
			mainSettingsDataSlaveComponents[i].set("visible", false);
		}
		pnlMainDataSettings.set("visible", true);
	}
};
Content.getComponent("btnMainSettingsHeaderData").setControlCallback(onbtnMainSettingsHeaderDataControl);

// On Other button.
inline function onbtnMainSettingsHeaderOtherControl(component, value)
{
	if (value)
	{
		local mainSettingsOtherSlaveComponents = [Content.getComponent("pnlMainInterfaceSettings"), Content.getComponent("pnlMainEngineSettings"), Content.getComponent("pnlMainDataSettings")];
		for (i = 0; i < mainSettingsOtherSlaveComponents.length; i++)
		{
			mainSettingsOtherSlaveComponents[i].set("visible", false);
		}
		pnlMainOtherSettings.set("visible", true);
	}
};
Content.getComponent("btnMainSettingsHeaderOther").setControlCallback(onbtnMainSettingsHeaderOtherControl);


function initializeSettings()
{
	// future.
}


/* EXAMPLE



reg setting1 = ["### SETTINGS1 ###",
{

"1": 123,
"2": 321,
"3": 000

}];
		
reg setting2 = ["### SETTINGS2 ###", {

"A": 1,
"B": 2,
"C": 3

}];
				
reg PluginSettings = [setting1, setting2];

const var PluginSettingsPath = "../PluginSettings.json";		
				
// Console.print(trace(PluginSettings));

Engine.dumpAsJSON(PluginSettings, PluginSettingsPath);

*/
				



