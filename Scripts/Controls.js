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
	
	// Declare AboutClose button.
	const var btnAboutClose = Content.addButton("btnAboutClose", 8 + 5, 84 + 5);
	btnAboutClose.set("width", 70);
	btnAboutClose.set("height", 14);
	btnAboutClose.set("isMomentary", true);
	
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

namespace VHistogram
{
    // Declare histogram panel.
    const var pnlVelocityHistogram = Content.addPanel("pnlVelocityHistogram", 190 - 10, 0);
    pnlVelocityHistogram.set("width", 128 + 10);
    pnlVelocityHistogram.set("height", 35);
    
    // Ring buffer for contain velocity values.
    reg velocityBuffer = [];
    reg bufferSize = 128;
    //var velocity;
    
    // Max value for each velocity.
    reg maxValues = [];
    
    // Init max values buffer.
    for (i = 0; i < bufferSize; i++) 
    {
	
        velocityBuffer[i] = 0;
        
        // Make start end bars same background shape.
        if (i < 5)
        {
            maxValues[i] = 10 + i * (i / 2);
        }
        else if (i >= 123)
        {
            maxValues[i] = 20 - 10 - (i - 128);
        }
        else
        {
            maxValues[i] = 20;
        }
        
    }
    
    // Add velocity into buffer function.
    inline function addVelocity(velocity)
    {
        local index = velocity - 1;
        index = Math.max(0, Math.min(127, index));
        
        velocityBuffer[index] = Math.min(maxValues[index], velocityBuffer[index] + 7); // +5 it's initially power.
        pnlVelocityHistogram.repaint();
    }
    
    // Fade function.
    inline function fadeValues()
    {
        local needsRepaint = false;
        
        for (i = 0; i < bufferSize; i++) 
        {
            if (velocityBuffer[i] > 0) 
            {
                velocityBuffer[i] = Math.max(0, velocityBuffer[i] - 0.010 * (velocityBuffer[i] + 1));
                needsRepaint = true;
            }
        }
        
        if (needsRepaint)
        {
            pnlVelocityHistogram.repaint();
        }
    }
    
    inline function getVelocityData()
    {
        return velocityBuffer;
    }
    
    inline function sendData()
    {
    	
    	// Send data for velocity histogram.
        local velocity = Message.getVelocity();
        VHistogram.addVelocity(velocity);
        
    }
    
}

// Declare VUMeter.
namespace VUMeter
{
  
  // Add VU Meter.
  const var fltPM = Content.addFloatingTile("fltPM", 0, 0);
  Content.setPropertiesFromJSON("fltPM",
  {
    "type": "ScriptFloatingTile",
    "id": "fltPM",
    "x": 323 - 10,
    "y": 0,
    "bgColour": 0,
    "itemColour": 0,
    "itemColour2": 0,
    "ContentType": "MatrixPeakMeter",
    "width": 116,
    "height": 35,
    "Data": "{\n  \"ProcessorId\": \"Master\",\n  \"Index\": -1,\n  \"FollowWorkspace\": false,\n  \"SegmentLedSize\": 0.0,\n  \"UpDecayTime\": 100.0,\n  \"DownDecayTime\": 1500.0,\n  \"UseSourceChannels\": true,\n  \"SkewFactor\": 0.75,\n  \"PaddingSize\": 3.0,\n  \"ShowMaxPeak\": 0.0,\n  \"ChannelIndexes\": [\n    0,\n    1\n  ]\n}"});
  
}

namespace vSelector
{
	
	// Declare the vendor selector UI Controls.
	const pnlMainVendorSelectorTab = Content.addPanel("pnlMainVendorSelectorTab", 244 - 5, 84 - 5);
	pnlMainVendorSelectorTab.set("width", 312 + 10);
	pnlMainVendorSelectorTab.set("height", 64 + 10);
	pnlMainVendorSelectorTab.set("popupOnRightClick", false);
	pnlMainVendorSelectorTab.set("holdIsRightClick", false);
	pnlMainVendorSelectorTab.set("visible", false);
	
	// Add vendors.
	const btnVendor = [];
	const btnText = ["Yamaha\n CFX", "Steinway\n D-274", "Fazioli\n F308", "Boesendorfer\n Imperial"];
	for (i = 0; i < 4; i++)
	{
		btnVendor[i] = Content.addButton("btnVendor" + i, 4 + (73 + 8 - 4) * i, 28);
		btnVendor[i].set("width", 73 + 10);
		btnVendor[i].set("height", 32 + 10);
		btnVendor[i].set("text", btnText[i]);
		btnVendor[i].set("radioGroup", 2);
		btnVendor[i].set("enableMidiLearn", false);
		btnVendor[i].set("saveInPreset", false);
		
	}
	
	// Add close button.
	const btnVendorSClose = Content.addButton("btnVendorSClose", 5 + 291, 5 + 7);
	btnVendorSClose.set("width",  14);
	btnVendorSClose.set("height", btnVendorSClose.get("width"));
	btnVendorSClose.set("isMomentary", true);
	btnVendorSClose.set("enableMidiLearn", false);
	
}

// Show/hide vendors panel button.
namespace selectVendorMenu
{
	
	// Declare s/h vendors panel button.
	const btnShowVendors = Content.addButton("btnShowVendors", 564 + 8, 0);
	btnShowVendors.set("width", 35);
	btnShowVendors.set("height", btnShowVendors.get("width"));
	btnShowVendors.set("enableMidiLearn", false);
	btnShowVendors.set("saveInPreset", false);
	btnShowVendors.setValue(0);
		
}

