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

// Temp incl.
//include("VUMeter.js"); // Temporary.

// Old includes.
include("MainUI/Logic/DynamicZoom/DynamicZoomObject.js");
include("Keyboard.js");
include("MainUI/LoadingControl/LoadingControlProgressBar.js");
include("MainUI/ButtonsControls/SettingsButtonObject.js");
include("MainUI/ButtonsControls/SettingsUIObject.js");

// Init. New includes.
include("App.js");
include("Paths.js");
include("Controls.js");
include("Paint.js");
include("LookAndFeel.js");
include("ControlsCallbacks.js");
include("Settings.js");
include("Timers.js");


// Declare settings path
const var SettingsPath = "../PluginSettings.json";

// Declare settings phase. [0 or 1].
reg SettingsState;

// Settings file name and container.
reg PluginSettings;

// Update after init phase declares. 
function updateByInit()
{
	// Set zoom level on init.
	switch (Engine.doubleToString(Settings.getZoomLevel(), 0))
	{
		case 0.75:
			resizeControl.cmbResize.setValue(1);
		break;
		
		case 0.80:
			resizeControl.cmbResize.setValue(2);
		break;
		
		case 1:
			resizeControl.cmbResize.setValue(3);
		break;
		
		case 1.25:
			resizeControl.cmbResize.setValue(4);
		break;
		
		case 1.50:
			resizeControl.cmbResize.setValue(5);
		break;
		
		case 1.75:
			resizeControl.cmbResize.setValue(6);
		break;
		
		case 1.80:
			resizeControl.cmbResize.setValue(7);
		break;
	}
}

updateByInit();

// Load settings.
PluginSettings = Engine.loadFromJSON(SettingsPath);

// Check container. if contain nothing set Init state.
if (PluginSettings == "")
{
	SettingsState = 0;
	Controls.pnlMissingSamples.set("visible", true);
	Controls.MainUI.set("enabled", false);	
}
else
{
	SettingsState = 1;
}

// Initialize settings.
validateSettings();

// Check samples on startup.
App.checkSamples();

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

	// Set Midi Sensitivity.
	Message.setVelocity(Math.range(Message.getVelocity() + (secondCtrls.knbSecondCtrls[1].getValue() / 2), 1, 127));
	
	// Set Octave && Semitones.
	Message.setNoteNumber(Message.getNoteNumber() + (12 * secondCtrls.knbSecondCtrls[5].getValue()) + secondCtrls.knbSecondCtrls[6].getValue());
	
	// Send velocity data to histogram.
	VHistogram.sendData();
	
	
}

function onNoteOff()
{
	
}
 function onController()
{
	for (i in pedalControls.btnCC)
	{
		if (Message.getControllerNumber() == i)
		{
			if (Message.getControllerValue() >= 64)
			{
				pedalControls.btnPlayPedalControls[pedalControls.btnCC.indexOf(i)].setValue(1);
			}
			else
			{
				pedalControls.btnPlayPedalControls[pedalControls.btnCC.indexOf(i)].setValue(0);
			}
		}
	}
} function onTimer()
{
	
}
 function onControl(number, value)
{
	
}
 