// Declare settings path. (default path is user presets, level up into path move file to root project directory).
const var PluginSettingsPath = "../PluginSettings.json";

// Declare Settings base variable (uses for dump json).
reg PluginSettings = Engine.loadFromJSON(PluginSettingsPath);

// Declare settings phase value
reg SettingsState = 0; // [1 or 0].

if (PluginSettings == "") 
{
	SettingsState = 0;
	// Console.print(SettingsState);
}
else
{
	SettingsState = 1;
	// Console.print(SettingsState);
}

// Console.print(trace(PluginSettings));

function SettingsValidation()
{	
	
	if (PluginSettings == "" && SettingsState == 0)
	{
		
		// Call settings exporter.
		defaultSettingsExporter();
		    	
    	// Apply settings.
    	userSettingsLoader();
    	
    	// Dump settings.
    	Engine.dumpAsJSON(PluginSettings, PluginSettingsPath);
    	
    	SettingsState = 1;
    	
    	// TODO: Add a locate samples floating panel on first launch.
    	
	}	
	else if (!PluginSettings == "" && SettingsState == 1)
	{
		
		// Call settings exporter.
		userSettingsExporter();
		
		// Apply settings.
    	userSettingsLoader();
		
		// Dump settings.
		Engine.dumpAsJSON(PluginSettings, PluginSettingsPath);
		
	}    	
}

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
