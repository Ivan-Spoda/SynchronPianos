// Set screen proprt.
var ScrW = 800;
var ScrH = 545;
Content.makeFrontInterface(ScrW, ScrH);

// Load fonts. Rajdhani FF.
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/Rajdhani-Regular.ttf", "Rajdhani");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/Rajdhani-Bold.ttf", "Rajdhani Bold");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/Rajdhani-Light.ttf", "Rajdhani Light");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/Rajdhani-Medium.ttf", "Rajdhani Medium");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/Rajdhani-SemiBold.ttf", "Rajdhani SemiBold");

// Source Sans Pro FF.
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-Regular.ttf", "Source Sans Pro");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-Black.ttf", "Source Sans Pro Black");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-BlackItalic.ttf", "Source Sans Pro BlackItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-Bold.ttf", "Source Sans Pro Bold");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-BoldItalic.ttf", "Source Sans Pro BoldItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-ExtraLight.ttf", "Source Sans Pro ExtraLight");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-ExtraLightItalic.ttf", "Source Sans Pro ExtraLightItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-Italic.ttf", "Source Sans Pro Italic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-Light.ttf", "Source Sans Pro Light");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-LightItalic.ttf", "Source Sans Pro LightItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-SemiBold.ttf", "Source Sans Pro SemiBold");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/SourceSansPro-SemiBoldItalic.ttf", "Source Sans Pro SemiBoldItalic");

// Boxed Round FF.
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRound.ttf", "Boxed Round");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundBold.ttf", "Boxed Round Bold");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundBoldItalic.ttf", "Boxed Round BoldItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundBook.ttf", "Boxed Round Book");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundBookItalic.ttf", "Boxed Round BookItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundExtralight.ttf", "Boxed Round Extralight");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundExtralightItalic.ttf", "Boxed Round ExtralightItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundHeavy.ttf", "Boxed Round Heavy");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundHeavyItalic.ttf", "Boxed Round HeavyItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundItalic.ttf", "Boxed Round Italic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundLight.ttf", "Boxed Round Light");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundLightItalic.ttf", "Boxed Round LightItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundMedium.ttf", "Boxed Round Medium");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundMediumItalic.ttf", "Boxed Round MediumItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundSemibold.ttf", "Boxed Round SemiBold");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundSemiboldItalic.ttf", "Boxed Round SemiboldItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundThin.ttf", "Boxed Round Thin");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/BoxedRoundThinItalic.ttf", "Boxed Round ThinItalic");

// Inria Sans FF.
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/InriaSans-Regular.ttf", "Inria Sans");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/InriaSans-Bold.ttf", "Inria Sans Bold");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/InriaSans-BoldItalic.ttf", "Inria Sans BoldItalic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/InriaSans-Italic.ttf", "Inria Sans Italic");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/InriaSans-Light.ttf", "Inria Sans Light");
Engine.loadFontAs("{PROJECT_FOLDER}Fonts/InriaSans-LightItalic.ttf", "Inria Sans LightItalic");

// Get Main Ui panel.
const var MainUI = Content.getComponent("MainUI");
MainUI.set("enabled", true);

// Add wallpaper.
const var MainBG = Content.addPanel("MainBG", 0, 0);
MainBG.set("width", 840);
MainBG.set("height", 455);
MainBG.set("borderSize", 0);
MainBG.set("borderRadius", 0);

// Declare Mics sampler.
const var MicSamples = Synth.getChildSynth("MicSamples");

// Declare Releases sampler.
const var ReleaseSamples = Synth.getChildSynth("ReleaseSamples");

// Declare PedNoise sampler.
const var PedalNoiseSamples = Synth.getChildSynth("PedalNoiseSamples");

// Init.
include("MainUI/Logic/DynamicZoom/DynamicZoomObject.js");
include("BottomHandler.js");
include("TopHandler.js");
include("Keyboard.js");
include("MainUI/VelocityMeter.js");
include("MainUI/LoadingControl/LoadingControlProgressBar.js");
include("MainUI/ButtonsControls/ResizeButtonObject.js");
include("MainUI/ButtonsControls/SettingsButtonObject.js");
include("MainUI/ButtonsControls/SettingsUIObject.js");

// SVG Paths.
const var missingSamplesClosePath = Content.createPath(); // Icon from Phosphoricons. Name: x, 32px, Regular, #000000.
missingSamplesClosePath.loadFromData([110,109,117,151,68,68,38,105,209,67,108,117,151,68,68,38,105,209,67,108,208,178,68,68,172,162,209,67,108,180,204,68,68,220,222,209,67,108,14,229,68,68,142,29,210,67,108,206,251,68,68,156,94,210,67,108,232,16,69,68,220,161,210,67,108,76,36,69,68,34,231,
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

// Declare load samples tip.
const var pnlMissingSamples = Content.addPanel("pnlMissingSamples", 309 - 5, 190 - 5);
pnlMissingSamples.set("width", 182 + 10);
pnlMissingSamples.set("height", 84 + 10);
pnlMissingSamples.set("visible", false);

// Declare close button.
const var btnMissingSamplesClose = Content.addButton("btnMissingSamplesClose", 157, 21);
btnMissingSamplesClose.set("width", 14);
btnMissingSamplesClose.set("height", btnMissingSamplesClose.get("width"));
btnMissingSamplesClose.set("isMomentary", true);
const var btnMissingSamplesCloseLaf = Content.createLocalLookAndFeel();
btnMissingSamplesClose.setLocalLookAndFeel(btnMissingSamplesCloseLaf);

// Draw button.
btnMissingSamplesCloseLaf.registerFunction("drawToggleButton", function(g, obj)
{
	
	// Declare assistant variables.
	var missingSamplesCloseIconArea = [obj.area[0] + 4, obj.area[1] + 4, obj.area[2] - 8, obj.area[3] - 8];
	
	if (!obj.down)
	{
	
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(missingSamplesClosePath, missingSamplesCloseIconArea);
		
	}
	
	if (obj.over)
	{
	
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(missingSamplesClosePath, missingSamplesCloseIconArea);
	
	}
	
	if (obj.down)
	{
	
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(missingSamplesClosePath, missingSamplesCloseIconArea);
	
	}

});

// Draw panel.
pnlMissingSamples.setPaintRoutine(function(g)
{
	
	// Declare assistant variables.
	var pnlMissingSamplesCornersData = 10;
	var pnlMissingSamplesShadowsRadius = 2;
	
	// Draw first sh.
	var pnlMissingSamplesShadow1 = Content.createPath();
	pnlMissingSamplesShadow1.addRoundedRectangle([5, 5, 182, 84], pnlMissingSamplesCornersData);
	g.drawDropShadowFromPath(pnlMissingSamplesShadow1, [5, 5, 182, 84], Colours.withAlpha(0x000000, 0.25), pnlMissingSamplesShadowsRadius, [0, 0]);
	
	// Draw first bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle([5, 5, 182, 84], pnlMissingSamplesCornersData);
	
	// Draw second sh.
	var pnlMissingSamplesShadow2 = Content.createPath();
	pnlMissingSamplesShadow2.addRoundedRectangle([10, 10, 172, 74], 5);
	g.drawDropShadowFromPath(pnlMissingSamplesShadow2, [10, 10, 172, 74], Colours.withAlpha(0x000000, 0.25), pnlMissingSamplesShadowsRadius, [0, 0]);
	
	// Draw second bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle([10, 10, 172, 74], 5);
	
	// Draw third bg.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([15, 15, 162, 26], 4);
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([15, 46, 162, 33], 4);
	

	// Draw title bg and text.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([18, 18, 156, 20], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Missing samples!", [18, 18, 156, 20]);
	
	// Draw fourth bg and throuble reason.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([18, 49, 156, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 10);
	g.drawMultiLineText("Select sample folder into:\n" + "Settings -> Data -> Select samples folder!", [18, 59], 156, "centred", 1.0);
	
});

// Set close button callback.
inline function onbtnMissingSamplesCloseControl(component, value)
{
	if (value)
	{
		pnlMissingSamples.set("visible", false);
		MainUI.set("enabled", true);
	}
};

Content.getComponent("btnMissingSamplesClose").setControlCallback(onbtnMissingSamplesCloseControl);

// Declare about panel.
const var pnlAbout = Content.addPanel("pnlAbout", 357 - 5, 104 - 5);
pnlAbout.set("width", 86 + 10);
pnlAbout.set("height", 106 + 10);
pnlAbout.set("visible", false);

// Declare SendReport button.
const var btnSendReport = Content.addButton("btnSendReport", 8 + 5, 67 + 5);
btnSendReport.set("width", 70);
btnSendReport.set("height", 14);
btnSendReport.set("isMomentary", true);
const var btnSendReportLaf = Content.createLocalLookAndFeel();
btnSendReport.setLocalLookAndFeel(btnSendReportLaf);

// Declare AboutClose button.
const var btnAboutClose = Content.addButton("btnAboutClose", 8 + 5, 84 + 5);
btnAboutClose.set("width", 70);
btnAboutClose.set("height", 14);
btnAboutClose.set("isMomentary", true);
const var btnAboutCloseLaf = Content.createLocalLookAndFeel();
btnAboutClose.setLocalLookAndFeel(btnAboutCloseLaf);

// Draw panel
namespace aboutDraw
{
	
	pnlAbout.setPaintRoutine(function(g)
	{
		
		// Draw shadows.
		var pnlshadow = Content.createPath();
		var cornersSize = 5;
		pnlshadow.addRoundedRectangle([5, 5, 86, 106], cornersSize);
		g.drawDropShadowFromPath(pnlshadow, [5, 5, 86, 106], Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);
		
		// Draw 1 bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.50));
		g.fillRoundedRectangle([5, 5, 86, 106], 10);
		
		// Draw 2 bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
		g.fillRoundedRectangle([10, 10, 76, 96], cornersSize);
		
		// Draw about title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([13, 13, 70, 14], 3);
		g.setFont("Rajdhani", 13);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.drawAlignedText("About", [13, 13, 70, 14], "centred");
		
		// Draw separator line.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle([8 + 5, 25 + 5, 70, 1], 0.50);
		
		// Draw 4 bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([8 + 5, 29 + 5, 70, 31], 5);
		
		// Draw Author && Uploader bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([11 + 5, 32 + 5, 64, 25], 3);
		
		// Author, separator line, and Uploader text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Author: It Used", [11 + 5, 32 + 5, 64, 12], "centred");
		
		// Separator.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([14 + 5, 44 + 5, 58, 1], 0.50);
		
		// Text again.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 10);
		g.drawAlignedText("Uploader: dz5", [11 + 5, 44 + 5, 64, 12], "centred");
		
		// Draw separator line.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle([8 + 5, 63 + 5, 70, 1], 0.50);
		
	});
	
	
	// Draw send report button
	btnSendReportLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 3);
		
		// Draw text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 11);
		g.drawAlignedText("Send Report", obj.area, "centred");
		
		if (obj.over)
		{
			// Draw bg.
			g.setColour(Colours.withAlpha(0xFFFFFF, 0.50 / 2));
			g.fillRoundedRectangle(obj.area, 3);
			
			// Draw text.
			g.setColour(Colours.withAlpha(0x000000, 0.80 / 2));
			g.setFont("Rajdhani", 11);
			g.drawAlignedText("Send Report", obj.area, "centred");
		}
				
	});
	
	// Draw close about button.
	btnAboutCloseLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 3);
		
		// Draw text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 11);
		g.drawAlignedText("Close", obj.area, "centred");
		
		if (obj.over)
		{
			// Draw bg.
			g.setColour(Colours.withAlpha(0xFFFFFF, 0.50 / 2));
			g.fillRoundedRectangle(obj.area, 3);
			
			// Draw text.
			g.setColour(Colours.withAlpha(0x000000, 0.80 / 2));
			g.setFont("Rajdhani", 11);
			g.drawAlignedText("Close", obj.area, "centred");
		}
	});
	
}

// Add Callbacks
namespace AboutCCallbacks
{
	
	// Send report callback.
	inline function onbtnSendReportControl(component, value)
	{	
		if (value)
		{
			Engine.openWebsite("https://t.me/MiDi_CC64");
		}
	};
	Content.getComponent("btnSendReport").setControlCallback(onbtnSendReportControl);
	
	// Close about window.
	inline function onbtnAboutCloseControl(component, value)
	{
		
		if (value)
		{
			pnlAbout.fadeComponent(false, animationFadeTime);
			MainUI.set("enabled", true);
		}
	};
	Content.getComponent("btnAboutClose").setControlCallback(onbtnAboutCloseControl);
	
}

// Declare settings path
const var SettingsPath = "../PluginSettings.json";

// Declare settings phase. [0 or 1].
reg SettingsState;

// Settings file name and container.
reg PluginSettings;

/*

inline function resetPurge()
{
	for (i = 1; i < 14; i++)
	{
		Synth.getChildSynth("Mic" + i + "Samples").setAttribute(12, 0.0);
		Synth.getChildSynth("Mic" + i + "Releases").setAttribute(12, 0.0);
	}
}



resetPurge();

*/


// Declare animation time control value.
reg animationFadeTime = 100;

// Update after init phase declares. 
function updateByInit()
{
	// Set zoom level on init.
	switch (Engine.doubleToString(Settings.getZoomLevel(), 0))
	{
		case 0.75:
			cmbResize.setValue(1);
		break;
		
		case 0.80:
			cmbResize.setValue(2);
		break;
		
		case 1:
			cmbResize.setValue(3);
		break;
		
		case 1.25:
			cmbResize.setValue(4);
		break;
		
		case 1.50:
			cmbResize.setValue(5);
		break;
		
		case 1.75:
			cmbResize.setValue(6);
		break;
		
		case 1.80:
			cmbResize.setValue(7);
		break;
	}
}

// Check and repaint velocity meter timer on init.
if (tmrVelocityMeterRepaint.isTimerRunning())
{
	tmrVelocityMeterRepaint.stopTimer();
}

// Note off callback call this timer for stop other velo-meter repaint timers.
const var tmrStopVelocityMeterRepaintTimers = Engine.createTimerObject();

tmrStopVelocityMeterRepaintTimers.setTimerCallback(function()
{	
	tmrVelocityMeterRepaint.stopTimer();
	tmrFadeVelocityIndicator.stopTimer();
	tmrStopVelocityMeterRepaintTimers.stopTimer();
});

updateByInit();

// Load settings.
PluginSettings = Engine.loadFromJSON(SettingsPath);

// Check container. if contain nothing set Init state.
if (PluginSettings == "")
{
	SettingsState = 0;
	pnlMissingSamples.set("visible", true);
	MainUI.set("enabled", false);	
}
else
{
	SettingsState = 1;
}

// Initialize settings.
validateSettings();

/* EXAMPLE

### SAVE ###

reg setting1 = ["### SETTINGS1 ###",
{

"set1": 123,
"set2": 321,
"set3": 000

}];
		
reg setting2 = ["### SETTINGS2 ###", {

"setA": 1,
"setB": 2,
"setC": 3

}];
				
reg PluginSettings = [setting1, setting2];

const var PluginSettingsPath = "../PluginSettings.json";		
				
// Console.print(trace(PluginSettings));

Engine.dumpAsJSON(PluginSettings, PluginSettingsPath);

### LOAD ###

PluginSettings = Engine.loadFromJSON(PluginSettingsPath);

Control.setValue(PluginSettings.set1);

*/



/* EXAMPLE FROM FORUM.

reg myJSONObj = Engine.loadFromJSON("..//MySettings.js") ;
if(myJSONObj == "")
{
    myJSONObj = {
             "setting1": 1,
              "setting2": "Hello",
              "setting3":27 
               };
     Engine.dumpAsJSON(myJSONObj , "..//MySettings.js");
};

inline function onSETTING1Control(component, value)
{
    Panel1.showControl(value);
    myJSONObj.setting1 = value;
    Engine.dumpAsJSON(myJSONObj, "..//MySettings.js");
    
};


*/
function onNoteOn()
{
	// Message.setVelocity(127);
	setVelocityIndicatorParameters();
}

// Set velocity meter indicator parameters.
function setVelocityIndicatorParameters()
{
	// Set indicator height parameters.
	velocityValue = Math.range(Message.getVelocity(), 1, 127);
	
	// Sets start vertical size.
	widthness = 24;
	
	// Sets start colour alpha.
	indicatorAlpha = 0.80;
	
	// Changes the size of the corners if the velocity indicator is nearby.
	if (velocityValue < 5 || velocityValue > 120)
	{
		pnlVelocityMeterCornersSize = 5 / 4;
	}
	else
	{
		pnlVelocityMeterCornersSize = 5;
	}
	
	// Start repaint timers.
	tmrVelocityMeterRepaint.startTimer(20);
	tmrFadeVelocityIndicator.startTimer(20);	
	
}
function onNoteOff()
{
	
	// Stop all velocity meter repaint timers.
	tmrStopVelocityMeterRepaintTimers.startTimer(2500);
}
 function onController()
{
	
	// Set custom CC to Soft pedal. (In custom_valueCC, Out 67CC).
	setSoftPedalCC();
	
	// Set custom CC to Sostenuto pedal. (In custom_valueCC, Out 66CC).
	setSostPedalCC();
	
	// Set custom CC to Sustain pedal. (In custom_valueCC, Out 64CC).
	setSostPedalCC();
		
	// Set activate Sustain pedal.
	activateContinuousSustainPedal();
	
}

// Set Soft pedal CC.
function setSoftPedalCC()
{	
	Message.ignoreEvent(false);
	
	if (Message.getControllerNumber() == knbSettingsInterfaceSoftPedalCC.getValue() &&  Message.getControllerNumber() != knbSettingsInterfaceSoftPedalCC.get("defaultValue"))
	{
		if (knbSettingsInterfaceSoftPedalCC.getValue() != knbSettingsInterfaceSoftPedalCC.get("defaultValue"))
		{
			Message.ignoreEvent(true);
			Message.setControllerNumber(knbSettingsInterfaceSoftPedalCC.get("defaultValue"));
			Message.setControllerValue(Message.getControllerValue());
		}
	}
}

// Set Sostenuto pedal CC.
function setSostPedalCC()
{	
	Message.ignoreEvent(false);
	
	if (Message.getControllerNumber() == knbSettingsInterfaceSostenutoPedalCC.getValue() &&  Message.getControllerNumber() != knbSettingsInterfaceSostenutoPedalCC.get("defaultValue"))
	{
		if (knbSettingsInterfaceSostenutoPedalCC.getValue() != knbSettingsInterfaceSostenutoPedalCC.get("defaultValue"))
		{
			Message.ignoreEvent(true);
			Message.setControllerNumber(knbSettingsInterfaceSostenutoPedalCC.get("defaultValue"));
			Message.setControllerValue(Message.getControllerValue());
		}
	}
}

// Set Sustain pedal CC.
function setSostPedalCC()
{	
	Message.ignoreEvent(false);
	
	if (Message.getControllerNumber() == knbSettingsInterfaceSustainPedalCC.getValue() &&  Message.getControllerNumber() != knbSettingsInterfaceSustainPedalCC.get("defaultValue"))
	{
		if (knbSettingsInterfaceSustainPedalCC.getValue() != knbSettingsInterfaceSustainPedalCC.get("defaultValue"))
		{
			Message.ignoreEvent(true);
			Message.setControllerNumber(knbSettingsInterfaceSustainPedalCC.get("defaultValue"));
			Message.setControllerValue(Message.getControllerValue());
		}
	}
}

// Set activate sustain pedal
function activateContinuousSustainPedal()
{
	
	if (btnSettingsInterfaceSustainPedalActivate.getValue() == 0)
	{
		if (Message.getControllerNumber() == knbSettingsInterfaceSustainPedalCC.get("defaultValue"))
		{
			Message.ignoreEvent(true);
		}
	}
	else
	{
		Message.ignoreEvent(false);
	}
}

function onTimer()
{
	
}
 function onControl(number, value)
{
	
}
 