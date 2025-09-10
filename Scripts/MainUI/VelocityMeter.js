// Init.
var pnlVelocityMeterWidth = 129;

// Declare shadow panel.
const var pnlVelocityMeterShadow = Content.addPanel("pnlVelocityMeterShadow", 185 - 5, 5 - 5);
pnlVelocityMeterShadow.set("width", pnlVelocityMeterWidth + 10);
pnlVelocityMeterShadow.set("height", 35);
pnlVelocityMeterShadow.set("borderSize", 0);
pnlVelocityMeterShadow.set("borderRadius", 5);

// Declare velocity meter panel.
const var pnlVelocityMeter = Content.addPanel("pnlVelocityMeter", 185, 5);
pnlVelocityMeter.set("width", pnlVelocityMeterWidth);
pnlVelocityMeter.set("height", 25);
pnlVelocityMeter.set("borderSize", 0);
pnlVelocityMeter.set("borderRadius", 5);

// Declare uses variables.
reg pnlVelocityMeterCornersSize = 5;
reg velocityValue;
reg yCenter = 12;
reg widthness = 0;
reg indicatorAlpha = 0.80;

// Start draw shadow.
pnlVelocityMeterShadow.setPaintRoutine(function(g)
{
	
	// Declare path.
	var veloMeterShadowPath = Content.createPath();
	veloMeterShadowPath.addRoundedRectangle(this.getLocalBounds(0), pnlVelocityMeterCornersSize);
	
	// Draw shadow.
	g.drawDropShadowFromPath(veloMeterShadowPath, [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 10, this.getLocalBounds(0)[3] - 10], Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
});

// Start drawing.
pnlVelocityMeter.setPaintRoutine(function(g)
{
	
	// Declare areas.
	var veloMetertextBgArea = [this.getLocalBounds(0)[0] + 30, this.getLocalBounds(0)[1] + 10, this.getLocalBounds(0)[2] - 40, this.getLocalBounds(0)[3] - 21];
	var veloMeterResizeIconWH = 24;
	var veloMeterResizeIconXY = veloMeterResizeIconWH / 2;
	var veloMeterLineCornerData = 0.5;
	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xcecece, 0.50));
	g.fillRoundedRectangle(this.getLocalBounds(0), pnlVelocityMeterCornersSize);
	
	// Draw broder lines and velocity numbers.
	g.setColour(Colours.withAlpha(0x000000, 0.30)); // 24.
	g.fillRoundedRectangle([this.getLocalBounds(0)[0] + 24, this.getLocalBounds(0)[1] + 2, 1, this.getLocalBounds(0)[3] - 4], veloMeterLineCornerData);
	g.setFont("RajdHani", 10);
	g.drawAlignedText("24", [this.getLocalBounds(0)[0] + 24, this.getLocalBounds(0)[3] - 9, 12, 9], "centred");
	
	g.setColour(Colours.withAlpha(0x000000, 0.30)); // 56.
	g.fillRoundedRectangle([this.getLocalBounds(0)[0] + 24 + 32, this.getLocalBounds(0)[1] + 2, 1, this.getLocalBounds(0)[3] - 4], veloMeterLineCornerData);
	g.setFont("RajdHani", 10);
	g.drawAlignedText("56", [this.getLocalBounds(0)[0] + 24 + 32, this.getLocalBounds(0)[3] - 9, 12, 9], "centred");
	
	g.setColour(Colours.withAlpha(0x000000, 0.30)); // 89.
	g.fillRoundedRectangle([this.getLocalBounds(0)[0] + 24 + 32 + 33, this.getLocalBounds(0)[1] + 2, 1, this.getLocalBounds(0)[3] - 4], veloMeterLineCornerData);
	g.setFont("RajdHani", 10);
	g.drawAlignedText("89", [this.getLocalBounds(0)[0] + 24 + 32 + 33, this.getLocalBounds(0)[3] - 9, 12, 9], "centred");
	
	g.setColour(Colours.withAlpha(0x000000, 0.30)); // 109.
	g.fillRoundedRectangle([this.getLocalBounds(0)[0] + 24 + 32 + 33 + 20, this.getLocalBounds(0)[1] + 2, 1, this.getLocalBounds(0)[3] - 4], veloMeterLineCornerData);
	g.setFont("RajdHani", 10);
	g.drawAlignedText("109", [this.getLocalBounds(0)[0] + 24 + 32 + 33 + 20, this.getLocalBounds(0)[3] - 9, 14, 9], "centred");
	
	// Draw velocity indicator.
	g.setColour(Colours.withAlpha(0x000000, indicatorAlpha));
	g.fillRoundedRectangle([this.getLocalBounds(0)[0] + velocityValue, yCenter - widthness / 2.1, 1, widthness], veloMeterLineCornerData);
	
});

const var tmrVelocityMeterRepaint = Engine.createTimerObject();

tmrVelocityMeterRepaint.setTimerCallback(function()
{
	pnlVelocityMeter.repaint();
});

// Create fade timer.
const var tmrFadeVelocityIndicator = Engine.createTimerObject();

tmrFadeVelocityIndicator.setTimerCallback(function()
{
	if (widthness > 0)
	{
		indicatorAlpha = indicatorAlpha - 0.0050;
		widthness = widthness - 0.25;
		if (pnlVelocityMeterCornersSize < 5)
		{
			pnlVelocityMeterCornersSize = pnlVelocityMeterCornersSize + 0.040;
		}
	}
});	





