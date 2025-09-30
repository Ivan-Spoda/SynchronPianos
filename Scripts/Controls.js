namespace Controls
{

	// Get Main Ui panel.
	const var MainUI = Content.getComponent("MainUI");
	MainUI.set("enabled", true);
	
	// Add wallpaper.
	const var MainBG = Content.addPanel("MainBG", 0, 0);
	MainBG.set("width", 840);
	MainBG.set("height", 455);
	MainBG.set("borderSize", 0);
	MainBG.set("borderRadius", 0);
	MainBG.loadImage(BGImgPath[0], BGImgName[0]);
	
	// Declare load samples tip.
	const var pnlMissingSamples = Content.addPanel("pnlMissingSamples", 309 - 5, 190 - 5);
	pnlMissingSamples.set("width", 182 + 10);
	pnlMissingSamples.set("height", 84 + 10);
	pnlMissingSamples.set("visible", false);
	
	// Declare close button.
	const var btnMissingSamplesClose = Content.addButton("btnMissingSamplesClose", 157, 21);
	btnMissingSamplesClose.set("width", 14);
	btnMissingSamplesClose.set("height", btnMissingSamplesClose.get("width"));
	btnMissingSamplesClose.set("isMomentary", true);
	const var btnMissingSamplesCloseLaf = Content.createLocalLookAndFeel();
	btnMissingSamplesClose.setLocalLookAndFeel(btnMissingSamplesCloseLaf);
	
	// Declare about panel.
	const var pnlAbout = Content.addPanel("pnlAbout", 357 - 5, 104 - 5);
	pnlAbout.set("width", 86 + 10);
	pnlAbout.set("height", 106 + 10);
	pnlAbout.set("visible", false);
	
	// Declare SendReport button.
	const var btnSendReport = Content.addButton("btnSendReport", 8 + 5, 67 + 5);
	btnSendReport.set("width", 70);
	btnSendReport.set("height", 14);
	btnSendReport.set("isMomentary", true);
	const var btnSendReportLaf = Content.createLocalLookAndFeel();
	btnSendReport.setLocalLookAndFeel(btnSendReportLaf);
	
	// Declare AboutClose button.
	const var btnAboutClose = Content.addButton("btnAboutClose", 8 + 5, 84 + 5);
	btnAboutClose.set("width", 70);
	btnAboutClose.set("height", 14);
	btnAboutClose.set("isMomentary", true);
	const var btnAboutCloseLaf = Content.createLocalLookAndFeel();
	btnAboutClose.setLocalLookAndFeel(btnAboutCloseLaf);
	
	// Add TopHandler ui element.
	Content.addPanel("pnlTopHandler", 0, 0);
	const var pnlTopHandler = Content.getComponent("pnlTopHandler");
	pnlTopHandler.set("width", ScrW);
	pnlTopHandler.set("height", 40);
	pnlTopHandler.set("borderSize", 0);
	pnlTopHandler.set("borderRadius", 10);
	
	// Add TopHandlerInstrumentLabel and TopHandlerVersionLabel ui element.
	Content.addLabel("lblTopHandlerInstrumentLabel", 5, 0);
	const var lblTopHandlerInstrumentLabel = Content.getComponent("lblTopHandlerInstrumentLabel");
	lblTopHandlerInstrumentLabel.set("textColour", Colours.withAlpha(0x000000, 0.80));
	lblTopHandlerInstrumentLabel.set("width", 180);
	lblTopHandlerInstrumentLabel.set("height", 32);
	lblTopHandlerInstrumentLabel.set("editable", 0);
	lblTopHandlerInstrumentLabel.set("fontName", "Boxed Round Book");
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
	lblTopHandlerVersionLabel.set("fontName", "Inria Sans Light");
	lblTopHandlerVersionLabel.set("alignment", "bottomLeft");
	lblTopHandlerVersionLabel.set("fontSize", 8);
	lblTopHandlerVersionLabel.set("text", "1.230");
	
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
	lblPostVendorLabel.set("fontName", "Boxed Round Book");
	lblPostVendorLabel.set("fontSize", 12);
	lblPostVendorLabel.set("alignment", "left");
	
	// Declare Voices stat label.
	const var lblVoicesStatLabel = Content.addLabel("lblVoicesStatLabel", 520, 0);
	lblVoicesStatLabel.set("width", 60);
	lblVoicesStatLabel.set("height", 18);
	lblVoicesStatLabel.set("text", "Voices: " + Engine.getNumVoices());
	lblVoicesStatLabel.set("fontName", "Boxed Round Book");
	lblVoicesStatLabel.set("fontSize", 12);
	lblVoicesStatLabel.set("alignment", "centred");
	
}