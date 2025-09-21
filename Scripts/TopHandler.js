// Init.

// Add TopHandler ui element.
Content.addPanel("pnlTopHandler", 0, 0);
const var pnlTopHandler = Content.getComponent("pnlTopHandler");
pnlTopHandler.set("width", ScrW);
pnlTopHandler.set("height", 40);
pnlTopHandler.set("borderSize", 0);
pnlTopHandler.set("borderRadius", 10);

// Customize panel.
pnlTopHandler.setPaintRoutine(function(g)
{
	// Declare shadow path and area.
	var topHandlerShadowPath = Content.createPath();
	var topHandlerShadowArea = [0, 0, this.getWidth(), this.getHeight() - 5];

	// Draw shadows.
	topHandlerShadowPath.addRoundedRectangle(topHandlerShadowArea, 10);
	g.drawDropShadowFromPath(topHandlerShadowPath, topHandlerShadowArea, Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);

	// Draw top handler bg.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
	g.fillRoundedRectangle([0, 0, this.getWidth(), this.getHeight() - 5], {CornerSize: 10, Rounded: [0, 0, 1, 1]});
});

// Add TopHandlerInstrumentLabel and TopHandlerVersionLabel ui element.
Content.addLabel("lblTopHandlerInstrumentLabel", 5, 0);
const var lblTopHandlerInstrumentLabel = Content.getComponent("lblTopHandlerInstrumentLabel");
lblTopHandlerInstrumentLabel.set("textColour", Colours.withAlpha(0x000000, 0.80));
lblTopHandlerInstrumentLabel.set("width", 180);
lblTopHandlerInstrumentLabel.set("height", 32);
lblTopHandlerInstrumentLabel.set("editable", 0);
lblTopHandlerInstrumentLabel.set("fontName", "Boxed Round");
lblTopHandlerInstrumentLabel.set("fontStyle", "Book");
lblTopHandlerInstrumentLabel.set("alignment", "left");
lblTopHandlerInstrumentLabel.set("fontSize", 25);
lblTopHandlerInstrumentLabel.set("text", "SYNCHRON PIANOS");

// Add TopHandlerVersionLabel ui element.
Content.addLabel("lblTopHandlerVersionLabel", 5, 0);
const var lblTopHandlerVersionLabel = Content.getComponent("lblTopHandlerVersionLabel");;
lblTopHandlerVersionLabel.set("textColour", Colours.withAlpha(0x000000, 0.30));
lblTopHandlerVersionLabel.set("width", 30);
lblTopHandlerVersionLabel.set("height", 35);
lblTopHandlerVersionLabel.set("editable", 0);
lblTopHandlerVersionLabel.set("fontName", "Inria Sans");
lblTopHandlerVersionLabel.set("fontStyle", "Light");
lblTopHandlerVersionLabel.set("alignment", "bottomLeft");
lblTopHandlerVersionLabel.set("fontSize", 8);
lblTopHandlerVersionLabel.set("text", "1.230");
