// Init. Declare handler.
const var pnlBottomHandler = Content.addPanel("pnlBottomHandler", 0, 0);
pnlBottomHandler.set("width", 800);
pnlBottomHandler.set("height", 20);
pnlBottomHandler.set("y", 545 - pnlBottomHandler.get("height"));

// Declare VSL label.
const var lblPostVendorLabel = Content.addLabel("lblPostVendorLabel", 2, 0);
lblPostVendorLabel.set("width", 140);
lblPostVendorLabel.set("height", 17);
lblPostVendorLabel.set("text", "VIENNA SYMPHONIC LIBRARY");
lblPostVendorLabel.set("fontName", "Boxed Round");
lblPostVendorLabel.set("fontSize", 12);
lblPostVendorLabel.set("fontStyle", "Book");
lblPostVendorLabel.set("alignment", "left");

// Declare Voices stat label.
const var lblVoicesStatLabel = Content.addLabel("lblVoicesStatLabel", 520, 0);
lblVoicesStatLabel.set("width", 60);
lblVoicesStatLabel.set("height", 18);
lblVoicesStatLabel.set("text", "Voices: " + Engine.getNumVoices());
lblVoicesStatLabel.set("fontName", "Boxed Round");
lblVoicesStatLabel.set("fontSize", 12);
lblVoicesStatLabel.set("fontStyle", "Book");
lblVoicesStatLabel.set("alignment", "centred");

// Update Voices stat.
const var tmrUpdateVoiceStat = Engine.createTimerObject();
tmrUpdateVoiceStat.setTimerCallback(function()
{
	lblVoicesStatLabel.set("text", "Voices: " + Engine.getNumVoices());
});
tmrUpdateVoiceStat.startTimer(20);


// Paint bottom panel
pnlBottomHandler.setPaintRoutine(function(g)
{
	
	// Draw bg.
	g.setColour(Colours.black);
	g.fillRoundedRectangle(this.getLocalBounds(0), {CornerSize: 10, Rounded: [0, 0, 1, 1]});
});


