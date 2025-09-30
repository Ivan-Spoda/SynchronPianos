// Init.
var MaxUp = 4;
var MaxDoun = 50;

const var pnlLoadingProgress = Content.addPanel("pnlLoadingProgress", 0, MaxDoun);
pnlLoadingProgress.set("width", 180);
pnlLoadingProgress.set("height", 10);
pnlLoadingProgress.set("x", 800 / 2 - pnlLoadingProgress.get("width") / 2);
pnlLoadingProgress.set("bgColour", 0x00000000);
pnlLoadingProgress.set("itemColour", 0x00000000);
pnlLoadingProgress.set("itemColour2", 0x00000000);
pnlLoadingProgress.set("textColour", 0x00000000);
pnlLoadingProgress.set("borderSize", 0);
pnlLoadingProgress.set("borderRadius", 0);

const var knbLoadingProgress = Content.addKnob("knbLoadingProgress", 0, 0); // default pos 550.
knbLoadingProgress.set("width", 130);
knbLoadingProgress.set("x", pnlLoadingProgress.get("width") - knbLoadingProgress.get("width"));
knbLoadingProgress.set("height", 10);
knbLoadingProgress.set("enabled", false);
const var knbLoadingProgressLaf = Content.createLocalLookAndFeel();
knbLoadingProgress.setLocalLookAndFeel(knbLoadingProgressLaf);
knbLoadingProgressLaf.registerFunction("drawRotarySlider", function(g, obj)
{
  
  // Draw background.
  g.setColour(Colours.withAlpha(0xFFFFFF, 0.10));
  g.fillRoundedRectangle(obj.area, 4.5);
  
  // Draw bar.
  g.setColour(Colours.withAlpha(0xFFFFFF, Math.range(obj.value, 0.50, 0.80)));
  g.fillRoundedRectangle([obj.area[0] + 2, obj.area[1] + 2, Math.range(obj.value, (obj.min + 0.050), obj.max) * (obj.area[2] - 4), obj.area[3] - 4], 3);
  
});

// Draw background panel.
pnlLoadingProgress.setPaintRoutine(function(g)
{
	
	// Draw a loading message bg.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.10));
	g.fillRoundedRectangle([0, 0, this.getLocalBounds(0)[2] - knbLoadingProgress.get("width") - 5, 10], 2);
	
	// Draw a load message text.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
	g.setFont("Boxed Round", 10);
	g.drawAlignedText("Loading...", [0, -0.50, this.getLocalBounds(0)[2] - knbLoadingProgress.get("width") - 5, 10], "centred");
});

// Animation In.
const var loadProgressAnimationIn = Engine.createTimerObject();
loadProgressAnimationIn.setTimerCallback(function()
{
  // timer callback
  
  pnlLoadingProgress.set("y", pnlLoadingProgress.get("y") - 2.5);
  
  if (pnlLoadingProgress.get("y") <= MaxUp) // Need change to less. 10 to 520
  {
    pnlLoadingProgress.set("y", MaxUp);
    loadProgressAnimationIn.stopTimer();
  }
  
  if (pnlLoadingProgress.getValue() == 1)
  {
    pnlLoadingProgress.set("y", pnlLoadingProgress.get("y") - 2.5);
    
    if (pnlLoadingProgress.get("y") <= MaxUp)
    {
      pnlLoadingProgress.set("y", MaxUp);
      loadProgressAnimationIn.stopTimer();
    }
    
  }
  
});

// Animation Out.
const var loadProgressAnimationOut = Engine.createTimerObject();
loadProgressAnimationOut.setTimerCallback(function()
{
  // timer callback
  
  pnlLoadingProgress.set("y", pnlLoadingProgress.get("y") + 2.5);
  
  if (pnlLoadingProgress.get("y") >= MaxDoun) // -12 to 550
  {
    pnlLoadingProgress.set("y", MaxDoun);
    loadProgressAnimationOut.stopTimer();
  }
  
  if (pnlLoadingProgress.getValue() == 0)
  {
    pnlLoadingProgress.set("y", pnlLoadingProgress.get("y") + 2.5);
    
    if (pnlLoadingProgress.get("y") >= MaxDoun)
    {
    pnlLoadingProgress.set("y", MaxDoun);
    loadProgressAnimationOut.stopTimer();
    }
    
  }
  
});

// Ask a preload progress.
const var tmrProgressRequest = Engine.createTimerObject();

tmrProgressRequest.setTimerCallback(function()
{
	knbLoadingProgress.setValue(Engine.getPreloadProgress());
});

// Call animation in.
function loadingProgressIn()
{
  if (pnlLoadingProgress.get("y") == MaxDoun) // -12 to 550
  {
    loadProgressAnimationIn.startTimer(11);
  }
};

// Call animation out.
function loadingProgressOut()
{
  if (pnlLoadingProgress.get("y") == MaxUp) // 10 to 520
  {
    loadProgressAnimationOut.startTimer(11);
  }
};

const var tmrRefreshPreloadingCallback = Engine.createTimerObject();

// Refresh 
tmrRefreshPreloadingCallback.setTimerCallback(function()
{
	if (tmrProgressRequest.isTimerRunning() == 0)
	{
		loadingProgressOut();
		
		if (tmrProgressRequest.isTimerRunning() == 0)
		{
			knbLoadingProgress.setValue(0);
		}
	}
	else
	{
		loadingProgressIn();
	}
});
tmrRefreshPreloadingCallback.startTimer(11);

// Start preload callback.
pnlLoadingProgress.setLoadingCallback(function(isPreloading)
{
	if (isPreloading)
	{
		pnlLoadingProgress.setValue(1);
		loadingProgressIn();
		tmrProgressRequest.startTimer(11);
	}
	else
	{
		pnlLoadingProgress.setValue(0);
		loadingProgressOut();
		tmrProgressRequest.stopTimer();
	}
});


