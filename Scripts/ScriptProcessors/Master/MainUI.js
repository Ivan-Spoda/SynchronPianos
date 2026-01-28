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

// Setup module tree.
namespace ModuleTree
{
	
	// Setup architecture. (Module tree).
	const numMics = 11;
	const arcBuilder = Synth.createBuilder();
	
	// Clear build.
	arcBuilder.clear();
	
	// Create global mod. (Half-Pedal).
	var GlobalMod = arcBuilder.create(arcBuilder.SoundGenerators.GlobalModulatorContainer, "GlobalMod", 0, arcBuilder.ChainIndexes.Direct);
	var HPRelMod = arcBuilder.create(arcBuilder.Modulators.KeyNumber, "HPRelMod", GlobalMod, arcBuilder.ChainIndexes.GlobalMod);
	Synth.getTableProcessor("HPRelMod").setTablePoint(0, 0, 0, 0.40, 0.50); // tIDX, pIDX, X, Y, C.
	Synth.getTableProcessor("HPRelMod").addTablePoint(0, 0.475, 0.40); // Add point. 1.
	Synth.getTableProcessor("HPRelMod").addTablePoint(0, 0.875, 0.40); // Add point. 2.
	Synth.getTableProcessor("HPRelMod").setTablePoint(0, 3, 1, 0.40, 0.50); // tIDX, pIDX, X, Y, C.
	
	// Create global mod. (Smooth Attack).
	var SAAttMod = arcBuilder.create(arcBuilder.Modulators.Velocity, "SAAttMod", GlobalMod, arcBuilder.ChainIndexes.GlobalMod);
	arcBuilder.setAttributes(SAAttMod, {"UseTable": 1});
	Synth.getTableProcessor("SAAttMod").setTablePoint(0, 0, 0, 0, 0.50); // tIDX, pIDX, X, Y, C.
	Synth.getTableProcessor("SAAttMod").setTablePoint(0, 1, 1, 0, 0.50); // tIDX, pIDX, X, Y, C.
	
	// Add Pre-Mixer Container.
	var PreMaster = arcBuilder.create(arcBuilder.SoundGenerators.SynthChain, "PreMaster", 0, arcBuilder.ChainIndexes.Direct);
	
	// Create Instrument Holder Container.
	var instrumentHolder = arcBuilder.create(arcBuilder.SoundGenerators.SynthChain, "Instrument Holder", PreMaster, arcBuilder.ChainIndexes.Direct);
	
	// Create 3 Sound state containers.
	var Mics = arcBuilder.create(arcBuilder.SoundGenerators.SynthChain, "Mics", instrumentHolder, arcBuilder.ChainIndexes.Direct); // Root index 5.
	var Releases = arcBuilder.create(arcBuilder.SoundGenerators.SynthChain, "Releases", instrumentHolder, arcBuilder.ChainIndexes.Direct); // Root index 6.
	var Noises = arcBuilder.create(arcBuilder.SoundGenerators.SynthChain, "Noises", instrumentHolder, arcBuilder.ChainIndexes.Direct); // Root index 7.
	for (i = 0; i < numMics; i++)
	{
		
		// --- Mics state --- \\
		{
	
			// Create sampler. (Mics).
			var Mic = arcBuilder.create(arcBuilder.SoundGenerators.StreamingSampler, "Mic" + (i + 1), Mics, arcBuilder.ChainIndexes.Direct);
			arcBuilder.setAttributes(Mic, {"SamplerRepeatMode": 2, "VoiceLimit": 128});
			
			// Remove the simple envelope.
			arcBuilder.clearChildren(Mic, arcBuilder.ChainIndexes.Gain);
			
			// Add the AHDSR.
			var MicEnv = arcBuilder.create(arcBuilder.Modulators.AHDSR, "MicEnv" + (i + 1), Mic, arcBuilder.ChainIndexes.Gain);
			arcBuilder.setAttributes(MicEnv, {"Attack": 1, "Release": 8000});
			var MicEnvMod = arcBuilder.create(arcBuilder.Modulators.GlobalVoiceStartModulator, "MicEnvMod" + (i + 1), MicEnv, 4);
			Synth.getModulator("MicEnvMod" + (i + 1)).connectToGlobalModulator("GlobalMod", "HPRelMod"); // Connect to half pedal mod.
			var MicSAttackMod = arcBuilder.create(arcBuilder.Modulators.GlobalVoiceStartModulator, "MicSAttackMod" + (i + 1), MicEnv, "Attack Time");
			Synth.getModulator("MicSAttackMod" + (i + 1)).connectToGlobalModulator("GlobalMod", "SAAttMod"); // Connect to smooth attack mod.
			
			// Add dynamic controller.
			var micVmod = arcBuilder.create(arcBuilder.Modulators.Velocity, "micVmod" + (i + 1), Mic, arcBuilder.ChainIndexes.Gain);
			arcBuilder.setAttributes(micVmod, {"UseTable": 1});
			
			// Add mic eq.
			var MicEq = arcBuilder.create(arcBuilder.Effects.CurveEq, "MicEq" + (i + 1), Mic, arcBuilder.ChainIndexes.FX);
			
			// Add mic settings effect.
			var MicSettings = arcBuilder.create(arcBuilder.Effects.SimpleGain, "MicSettings" + (i + 1), Mic, arcBuilder.ChainIndexes.FX);
			
			// Add reverb send effect.
			var MicReverbSend = arcBuilder.create(arcBuilder.Effects.SendFX, "MicReverbSend" + (i + 1), Mic, arcBuilder.ChainIndexes.FX);
			arcBuilder.setAttributes(MicReverbSend, {"SendIndex": 2});
		
			// Add sympathetic send effect.
			var MicSympatheticSend = arcBuilder.create(arcBuilder.Effects.SendFX, "MicSympatheticSend" + (i + 1), Mic, arcBuilder.ChainIndexes.FX);
			arcBuilder.setAttributes(MicSympatheticSend, {"SendIndex": 1});
			
		}
		
		// --- Releases state --- \\
		{
			
			// Create sampler (Releases).
			var RT = arcBuilder.create(arcBuilder.SoundGenerators.StreamingSampler, "RT" + (i + 1), Releases, arcBuilder.ChainIndexes.Direct);
			arcBuilder.setAttributes(RT, {"SamplerRepeatMode": 3, "VoiceLimit": 64});			
			
			// Add a release trigger function.
			var RTFunction = arcBuilder.create(arcBuilder.MidiProcessors.ScriptProcessor, "RTFunction" + (i + 1), RT, arcBuilder.InterfaceTypes.MidiProcessor);
			Synth.getMidiProcessor("RTFunction" + (i + 1)).restoreState("1508.3ocmWsraabCEclDOFUJHEn+ALZQvnVEWI23jh57vwV10FwufkiSABBJFogRhviHEFxwNpIYe20cEn8Kn+Bca+E5ORW2U8dI47RVxxMyBAM79fGdtmKImiiE8nRoH1wcoSmLl539Edc5EyFqNNyxdscbuq2ImtSBumhI3sb1bx3.ojF535dai2N25Oti2VBthxUqHopWyBUC8e7ZMqud0BCuKkMXnxu0iWCFuZLc.IhNHPI1ZnHNj7TR+fHIccig.o5T1nBucnPQAeZBQ1SvkJxV6dzIs+wS28js6r6Q62Frs5ZqaswAm2KTBisMe.iSWoWLMPQOfEx1mIU90Sc7BZjnGSM4rfnD5MveEfIzs271LbzUwOHQiszkZPX3lIJkf6WCsTqAoYCRKjLxCYe8Je1AYrAg0ZsqF3KTf6IAyaByLCg+MMmJ7y4cQRsbjujK55WCGGB4g3LhQXcEKamDvGP8gweDZakV44S0M5p46zftQT+ZVa3p3g1bZGBy4wBICUSoocUyJsLV2mxGnFNKzZrTCiMGulAwr6WajHDmZyxZFlYbvpVeVkwifJNouUeSFGEL4DZDMPRQMmOpkNLYTWZbiL4R8puuZE3uAQjd.9N.ZUBFPWY.UskHHVRaSUIbJJard0urW6.yXtOUIviUxh3SKFKMuclvAniHaJHQ9pho8z3.tbrPRewHQBGjsEPLLO3zXxDPjGyT8FtSPnIa3LO3pybcszsWCR+oC+LQTxH5MK9BH76CXb+Trn+g0m3WTVmml500N7d8u3igJCo.MfzY.fDnP566aaZgHe0XrC0uN4AlV02jik2Vm70oc.EmDP2sRSKhxmk.KdPEwSSE5ZNFk2lX0HoN4KgFs7v+jXnGTX5rP4iUKP3n+G0ueabBogaNY6Kf1g8BWPhyokNAiFGQk6HhOfEEw5PgdrPoedWQA9.Eso4sGzFDqkwk2nL2P0OVMqyQvQ04QPAFaOvB68raNVpnVALVIUSvFvEwT85wWEmPw4x1yvK2ybX1RyufSWT1oyrvrnKp7s0KnPP6Ssnxa8f9FsCVMzaQIfNgy57JXbqH1rwcgEK492m36q.0X5AZnbA1mqI4ISe.FxLH0joCKMWH2fH.jEZOJbjHe87graGif8iynzzu+0VaP3NEmjYbNUh5jmQZhwcOiRkI6jHUPW9wzvfn1hK42jR90QgOENzm7gOTlOLDBN7b4cKfP7lL53XJdkkWRmHQLClyUDf4yDL35N95EisLnozoOKXNjPi+2rVcSsTWjJVkvS5hEQQnSUee1FjkNfI0izjgrwid3BpAn44RHFN95IEyVwl5z7VsohxLQwhc7IjVq9sFJOU3WYZVO06FKNeVd0rAZI8O1YXH0JfAxU4bed5g7XJ0NJuDOjjXsXkw8.XkdouuypUl61iUr6gTZjtvkKOOsYNKeYm.lkzB2Ayu1ELICN4oVJ9L4N+FUywiBykVrA2ze6PlRD2QASkzw0aSQ3jNCAQhi6s8Z4blIKlW5HhD3+Z5zybErBNJ36wYpiFSsu6r0PVTX1GNHcfQLA433trkjAWU5Oz3yseng4dqNL3qIV1CoTGM3cbqrjS5yMH1OyyrGvmVz2wKi7mNA+yymaB5DwBowVnikgoi8YajG6RlXuqMV8sHzgVwyVDuJzCCTANt2xy4l.AjAvixmAC7p8ZiYB9dMaAAJRiowJFV+caSu.5yMe9WEu1T44JwXcEazXAGKeofe90r2A5HWbplf+opg1yB2awkMcB90hIPIDQJF.jS7d8PJmP4HkERhMaLPjlqzPtDtPCzDGMgzkBGJvFLfFCtcIFCWPDpgvsjOG1liDDSICoQgqTBbKciTEZ70vcNKvkWjvPG9ekFNFsTQG2g8S5B0u+a3ye97QAuKutc3FyXFtN4S4ZvSf+bI9Y33K+K7xP8GeiuENE5qtXMkN2+vsJf+QrvvHZ5mwkA6M9kMJtxR6gJtx94+dCYR+9LLmdjQRG7a0xXJ3B8fmKuZp18+.bz.8eA");
			
			// Remove the simple envelope.
			arcBuilder.clearChildren(RT, arcBuilder.ChainIndexes.Gain);
			
			// Add the AHDSR.
			var RTEnv = arcBuilder.create(arcBuilder.Modulators.AHDSR, "RTEnv" + (i + 1), RT, arcBuilder.ChainIndexes.Gain);
			arcBuilder.setAttributes(RTEnv, {"Attack": 150, "Release": 1500});
			
			// Add dynamic controller.
			var RTVelMod = arcBuilder.create(arcBuilder.Modulators.Velocity, "RTVelMod" + (i + 1), RT, arcBuilder.ChainIndexes.Gain);
			arcBuilder.setAttributes(RTVelMod, {"UseTable": 1});
			
			// Add reverb send effect.
			var RTReverbSend = arcBuilder.create(arcBuilder.Effects.SendFX, "RTReverbSend" + (i + 1), RT, arcBuilder.ChainIndexes.FX);
			arcBuilder.setAttributes(RTReverbSend, {"SendIndex": 2});
			
		}
		
	}
	
	// --- Noise state --- \\
	{
		
		// Create sampler (Noise).
		var NS = arcBuilder.create(arcBuilder.SoundGenerators.StreamingSampler, "NS", Noises, arcBuilder.ChainIndexes.Direct);
		arcBuilder.setAttributes(NS, {"VoiceLimit": 4, "VoiceAmount": 4, "SamplerRepeatMode": 3, "OneShot": 1});
		
		// Remove the simple envelope.
		arcBuilder.clearChildren(NS, arcBuilder.ChainIndexes.Gain);
		
		// Add the AHDSR.
		var NSEnv = arcBuilder.create(arcBuilder.Modulators.AHDSR, "NSEnv", NS, arcBuilder.ChainIndexes.Gain);
		arcBuilder.setAttributes(NSEnv, {"Attack": 1, "Release": 500});
		
		// Create gain effect.
		var NSGain = arcBuilder.create(arcBuilder.Effects.SimpleGain, "NSGain", NS, arcBuilder.ChainIndexes.FX);
		
	}
	
	// --- Sympathehic Resonance --- \\
	{
		
		// Create send container.
		var Sympathetic = arcBuilder.create(arcBuilder.SoundGenerators.SendContainer, "Sympathetic", 0, arcBuilder.ChainIndexes.Direct);
		
		// Add IR reverb.
		var SympatheticIR = arcBuilder.create(arcBuilder.Effects.Convolution, "SympatheticIR", Sympathetic, arcBuilder.ChainIndexes.FX);
		
	}
	
	// --- Reverb --- \\
	{
		
		// Create send container.
		var Reverb = arcBuilder.create(arcBuilder.SoundGenerators.SendContainer, "Reverb", 0, arcBuilder.ChainIndexes.Direct);
		
		// Add reverb settings.
		var ReverbSettings = arcBuilder.create(arcBuilder.Effects.SimpleGain, "ReverbSettings", Reverb, arcBuilder.ChainIndexes.FX);
		
		// Add IR reverb.
		var ReverbFX = arcBuilder.create(arcBuilder.Effects.SimpleReverb, "ReverbFX", Reverb, arcBuilder.ChainIndexes.FX);
		
	}
	
	// Update Module tree.
	arcBuilder.flush();
	
}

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

// Load settings.
PluginSettings = Engine.loadFromJSON(SettingsPath);

// Check Zoom level.
resizeControl.cmbResize.set("text", Settings.getZoomLevel());
for (i = 0; i < 8; i++)
{
	resizeControl.cmbResize.setValue(i);
	if (parseFloat(resizeControl.cmbResize.getItemText().replace("%")) / 100 == resizeControl.cmbResize.get("text"))
	{
		break;
	}
	
}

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
 