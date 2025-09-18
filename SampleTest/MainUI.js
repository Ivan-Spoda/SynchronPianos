// Init.
var ScrW = 800;
var ScrH = 545;
Content.makeFrontInterface(ScrW, ScrH);

// Declare master channel.
const var Master = Synth.getChildSynth("Master");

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

// Includes.
include("Keyboard.js");
include("TopHandler.js");
include("MainControls.js");
include("MainUI/VelocityMeter.js");
include("MainUI/Logic/DynamicZoom/DynamicZoomObject.js");
include("MainUI/ButtonsControls/SettingsButtonObject.js");
include("MainUI/ButtonsControls/ResizeButtonObject.js");
include("MainUI/Logic/SettingsLogic/SettingsObject.js");
include("MainUI/LoadingControl/LoadingControlProgressBar.js");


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
 