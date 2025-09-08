// Init.
var ScrW = 800;
var ScrH = 545;
Content.makeFrontInterface(ScrW, ScrH);

// Includes.
include("Keyboard.js");
include("TopHandler.js");
include("MainControls.js");
include("MainUI/ButtonsControls/ResizeButtonObject.js");
include("MainUI/VelocityMeter.js");

// Check and repaint velocity meter timer on init.
if (tmrVelocityMeterRepaint.isTimerRunning())
{
	tmrVelocityMeterRepaint.stopTimer();
}function onNoteOn()
{
	setVelocityIndicatorParameters();
}

// Set velocity indicator parameters.
function setVelocityIndicatorParameters()
{
	// Set indicator height parameters.
	velocityValue = Message.getVelocity();
	
	widthness = 24;
	
	indicatorAlpha = 0.80;
	
	if (velocityValue < 4 || velocityValue > 120)
	{
		pnlVelocityMeterCornersSize = 5 / 2;
	}
	else
	{
		pnlVelocityMeterCornersSize = 5;
	}
	
	// widthness = Math.randInt(1, 24);
	tmrVelocityMeterRepaint.startTimer(20);
	tmrFadeVelocityIndicator.startTimer(20);
}
 function onNoteOff()
{
	
	if (widthness == 0)
	{
		tmrVelocityMeterRepaint.stopTimer();
		tmrFadeVelocityIndicator.stopTimer();
	}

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
 