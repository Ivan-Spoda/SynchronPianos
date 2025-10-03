namespace Timers
{

	// Update Voices stat.
	const var tmrUpdateVoiceStat = Engine.createTimerObject();
	tmrUpdateVoiceStat.setTimerCallback(function()
	{
		Controls.lblVoicesStatLabel.set("text", "Voices: " + Engine.getNumVoices());
	});
	tmrUpdateVoiceStat.startTimer(11);
	
}

namespace VHistogramFade
{
    const var FadeTime = Engine.createTimerObject();
    
    FadeTime.setTimerCallback(function()
    {
        VHistogram.fadeValues();
    });
    FadeTime.startTimer(11);
}