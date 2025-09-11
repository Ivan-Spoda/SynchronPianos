// Init.
var ScrW = 800;
var ScrH = 545;
Content.makeFrontInterface(ScrW, ScrH);

// Declare master channel.
const var Master = Synth.getChildSynth("Master");

// Includes.
include("Keyboard.js");
include("TopHandler.js");
include("MainControls.js");
include("MainUI/ButtonsControls/ResizeButtonObject.js");
include("MainUI/VelocityMeter.js");
include("MainUI/ButtonsControls/SettingsButtonObject.js");
include("MainUI/Logic/SettingsLogic/SettingsObject.js");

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
	if (velocityValue < 4 || velocityValue > 124)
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
	
}
 function onTimer()
{
	
}
 function onControl(number, value)
{
	
}
 