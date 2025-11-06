namespace Controls
{

	// Get Main Ui panel.
	const var MainUI = Content.addPanel("MainUI", 0, 0);
	MainUI.set("width", 800);
	MainUI.set("height", 545);
	MainUI.set("enabled", true);
	
	// Add wallpaper.
	const var MainBG = Content.addPanel("MainBG", 0, 0);
	MainBG.set("width", 840);
	MainBG.set("height", 455);
	MainBG.set("borderSize", 0);
	MainBG.set("borderRadius", 0);
	for (i = 0; i < App.BGImgPath.length; i++)
	{
		MainBG.loadImage(BGImgPath[i], App.BGImgName[i]);
	}
	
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
	const pnlTopHandler0 = Content.addPanel("pnlTopHandler0", 0, 0);
	pnlTopHandler0.set("width", 800);
	pnlTopHandler0.set("height", 40);
	pnlTopHandler0.set("borderSize", 0);
	pnlTopHandler0.set("borderRadius", 10);
	pnlTopHandler0.set("parentComponent", "MainUI");
	const pnlTopHandler = Content.addPanel("pnlTopHandler", 0, 0);
	pnlTopHandler.set("width", 800);
	pnlTopHandler.set("height", 40);
	pnlTopHandler.set("borderSize", 0);
	pnlTopHandler.set("borderRadius", 10);
	pnlTopHandler.set("parentComponent", "pnlTopHandler0");
	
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
	lblTopHandlerInstrumentLabel.set("parentComponent", "pnlTopHandler");
	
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
	lblTopHandlerVersionLabel.set("parentComponent", "pnlTopHandler");
	
	// Init. Declare bottom handler.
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

namespace thVolKnb
{
	
	// Declare volume knob.
	const knbThVol = Content.addKnob("knbThVol", 425, 0);
	Content.setPropertiesFromJSON("knbThVol", {
    "style": "Knob",
    "middlePosition": -12,
    "defaultValue": 0,
    "stepSize": 0.1,
    "max": 0,
    "min": -100,
    "width": 35,
    "height": 35,
    "parentComponent": "pnlTopHandler",
    "showTextBox": false,
    "enableMidiLearn": false,
    "bgColour": 0,
    "itemColour": 0,
    "itemColour2": 0,
    "textColour": 0});
	
}

namespace VHistogram
{
    // Declare histogram panel.
    const var pnlVelocityHistogram = Content.addPanel("pnlVelocityHistogram", 190 - 10, 0);
    pnlVelocityHistogram.set("width", 128 + 10);
    pnlVelocityHistogram.set("height", 35);
    pnlVelocityHistogram.set("parentComponent", "pnlTopHandler");
    
    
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
    "parentComponent": "pnlTopHandler",
    "itemColour": 0,
    "itemColour2": 0,
    "ContentType": "MatrixPeakMeter",
    "width": 116,
    "height": 35,
    "Data": "{\n  \"ProcessorId\": \"Master\",\n  \"Index\": -1,\n  \"FollowWorkspace\": false,\n  \"SegmentLedSize\": 0.0,\n  \"UpDecayTime\": 100.0,\n  \"DownDecayTime\": 1500.0,\n  \"UseSourceChannels\": false,\n  \"SkewFactor\": 0.40,\n  \"PaddingSize\": 3.0,\n  \"ShowMaxPeak\": 0.0,\n  \"ChannelIndexes\": [\n    0,\n    1\n  ]\n}"});
  
}

/*

// Tab panels.
namespace tabPanels
{
	
	// Declare panels.
	const pnlTab = [];
	for (i = 0; i < 3; i++)
	{
		
		pnlTab[i] = Content.addPanel("pnlTab" + i, 0, 35);
		pnlTab[i].set("width", 800);
		pnlTab[i].set("height", 420);
		Content.setPropertiesFromJSON("pnlTab" + i, {
		"bgColour": 0,
		"itemColour": 0,
		"itemColour2": 0,
		"textColour": 0,
		"borderSize": 0.0,
		"borderRadius": 0.0,
		"popupOnRightClick": false,
		"holdIsRightClick": false});
		
	}
	
}

*/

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
	const btnText = ["Yamaha\nCFX", "Steinway\nD-274", "Fazioli\nF308", "Boesendorfer\nImperial"];
	for (i = 0; i < 4; i++)
	{
		btnVendor[i] = Content.addButton("btnVendor" + i, 4 + (73 + 8 - 4) * i, 28);
		btnVendor[i].set("width", 73 + 10);
		btnVendor[i].set("height", 32 + 10);
		btnVendor[i].set("text", btnText[i]);
		btnVendor[i].set("radioGroup", 2);
		btnVendor[i].set("enableMidiLearn", false);
		btnVendor[i].set("saveInPreset", false);
		btnVendor[i].set("parentComponent", "pnlMainVendorSelectorTab");
		btnVendor[i].setValue(0);
		
	}
	
	// Add close button.
	const btnVendorSClose = Content.addButton("btnVendorSClose", 5 + 291, 5 + 7);
	btnVendorSClose.set("width",  14);
	btnVendorSClose.set("height", btnVendorSClose.get("width"));
	btnVendorSClose.set("isMomentary", true);
	btnVendorSClose.set("enableMidiLearn", false);
	btnVendorSClose.set("parentComponent", "pnlMainVendorSelectorTab");
	
}

// Show/hide vendors panel button.
namespace selectVendorMenu
{
	
	// Declare s/h vendors panel button.
	const btnShowVendors = Content.addButton("btnShowVendors", 564 + 7, 0);
	btnShowVendors.set("width", 35);
	btnShowVendors.set("height", btnShowVendors.get("width"));
	btnShowVendors.set("enableMidiLearn", false);
	btnShowVendors.set("saveInPreset", false);
	btnShowVendors.set("parentComponent", "pnlTopHandler");
	btnShowVendors.setValue(0);
		
}

// Resize button.
namespace resizeControl
{
	
	// Declare combobox.
	const var cmbResize = Content.addComboBox("cmbResize", 474, 0);
	cmbResize.set("itemColour", Colours.withAlpha(0xcecece, 0.50));
	cmbResize.set("itemColour2", cmbResize.get("itemColour"));
	cmbResize.set("width", 70);
	cmbResize.set("height", 35);
	cmbResize.set("saveInPreset", true);
	cmbResize.set("useCustomPopup", true);
	cmbResize.set("fontName", "Rajdhani");
	cmbResize.set("fontSize", 17);
	cmbResize.set("fontStyle", "Regular");
	cmbResize.set("items", "75%\n80%\n100%\n125%\n150%\n175%\n180%\nReset");
	cmbResize.set("popupAlignment", "bottom");
	cmbResize.set("parentComponent", "pnlTopHandler");
	cmbResize.set("defaultValue", 3);
	
}

// Tab panel.
namespace mainTabControls
{
	
	// Declare tab panel bg.
	const pnlTabPanelBG = Content.addPanel("pnlTabPanelBG", 0, 0);
	Content.setPropertiesFromJSON("pnlTabPanelBG", 
	{
	  "type": "ScriptPanel",
	  "id": "pnlTabPanelBG",
	  "width": 132.0,
	  "height": 34.0,
	  "x": 800 / 2 - pnlTabPanelBG.get("width") / 2,
	  "y": 48,
	  "borderSize": 0.0,
	  "borderRadius": 0.0,
	  "bgColour": 0,
	  "itemColour": 0,
	  "itemColour2": 0,
	  "textColour": 0,
	  "popupOnRightClick": false,
	  "holdIsRightClick": false
	});
	
	// Declare tab controls.
	const btnTab = [];
	const tabText = ["Play", "Mix", "Edit"];
	for (i = 0; i < 3; i++)
	{
	
		btnTab[i] = Content.addButton("btnTab" + i, 5 + 2 + (36 + 5) * i, 5 + 2);
		Content.setPropertiesFromJSON("btnTab" + i,
		{
			"width": 36,
			"height": 20,
			"bgColour": 0,
			"itemColour": 0,
			"itemColour2": 0,
			"textColour": 0,
			"enableMidiLearn": false,
			"radioGroup": "3",
			"text": tabText[i],
			"parentComponent": "pnlTabPanelBG"
	    });
	    
	}
	
}

// Main controls0.
namespace playMainControls0
{
	
	// Declare panel.
	const playMainPanel0 = Content.addPanel("playMainPanel0", 10 - 5, 35 + 70 - 5); // -5 from xy. (margin for sh).
	playMainPanel0.set("width", 154 + 10);
	playMainPanel0.set("height", 278 + 10);
    		
}

// Main controls.
namespace playMainControls
{
	
	// Declare panel.
	const playMainPanel = Content.addPanel("playMainPanel", 10 - 5, 35 + 70 - 5); // -5 from xy. (margin for sh).
	playMainPanel.set("width", 154 + 10);
	playMainPanel.set("height", 278 + 10);
	//playMainPanel.set("parentComponent", "playMainPanel0");
    		
}

// Main controls.
namespace mainCtrls
{
	
	// Declare knob. 0 - Reverb. 1 - Volume. 2 - Dynamic. Up/down.
	const knbMainCtrl = [];
	var knbNameText = ["REVERB", "VOLUME", "DYNAMIC"];
	var knbValMeasuringUnit = ["db", "db", "%"];
	for (i = 0; i < 3; i++)
	{
		
		knbMainCtrl[i] = Content.addKnob("knbMainCtrl" + i, 83, 15 + (66 + 30) * i);
		knbMainCtrl[i].set("width", 66);
		knbMainCtrl[i].set("height", knbMainCtrl[i].get("width"));
		knbMainCtrl[i].set("parentComponent", "playMainPanel");
		knbMainCtrl[i].set("text", knbValMeasuringUnit[i]);
		
		if (i == 0)
		{
	
			knbMainCtrl[i].set("max", 0);
			knbMainCtrl[i].set("min", -100);
			knbMainCtrl[i].set("middlePosition", -12);
			knbMainCtrl[i].set("defaultValue", -12);
			knbMainCtrl[i].set("stepSize", 0.1);
			
		}
		if (i == 1)
		{
			
			knbMainCtrl[i].set("max", 0);
			knbMainCtrl[i].set("min", -100);
			knbMainCtrl[i].set("middlePosition", -12);
			knbMainCtrl[i].set("defaultValue", 0);
			knbMainCtrl[i].set("stepSize", 0.1);
			knbMainCtrl[i].set("linkedTo", "knbThVol");
			
			
		}
		if (i == 2)
		{
	
			knbMainCtrl[i].set("max", 150);
			knbMainCtrl[i].set("min", 50);
			knbMainCtrl[i].set("middlePosition", 100);
			knbMainCtrl[i].set("defaultValue", 100);
			knbMainCtrl[i].set("stepSize", 0.1);
			
		}
		
	}
	
	// Declare name labels.
	const lblNameTitleLbls = [];
	for (i = 0; i < 3; i++)
	{
		
		lblNameTitleLbls[i] = Content.addLabel("lblNameTitleLbls" + i, 15, 15 + 5 + (28 + 68) * i);
		lblNameTitleLbls[i].set("width", 68);
		lblNameTitleLbls[i].set("height", 28);
		lblNameTitleLbls[i].set("text", knbNameText[i]);
		lblNameTitleLbls[i].set("parentComponent", "playMainPanel");
		lblNameTitleLbls[i].set("fontName", "Rajdhani");
		Content.setPropertiesFromJSON("lblNameTitleLbls" + i, {
		"fontSize": 17 + 5,
		"editable": false,
		"fontStyle": "Regular",
		"textColour": 4291743438,
		"itemColour2": 0});
		
	}
	
	// Declare value labels.
	const lblNameValueLbls = [];
	for (i = 0; i < 3; i++)
	{
		
		lblNameValueLbls[i] = Content.addLabel("lblNameValueLbls" + i, 15, 43 + 5 + (28 + 68) * i);
		lblNameValueLbls[i].set("width", 68);
		lblNameValueLbls[i].set("height", 28);
		lblNameValueLbls[i].set("parentComponent", "playMainPanel");
		lblNameValueLbls[i].set("fontName", "Rajdhani");
		lblNameValueLbls[i].set("alignment", "left");
		lblNameValueLbls[i].set("text", knbMainCtrl[i].getValue());
		Content.setPropertiesFromJSON("lblNameValueLbls" + i, {
		"fontSize": 34,
		"editable": false,
		"fontStyle": "Regular",
		"textColour": 4291743438,
		"itemColour2": 0});
	
	}

}

// Second Play ctrls.
namespace secondCtrls
{
	
	// Declare bg panel.
	const pnlSecondCtrlsBg = Content.addPanel("pnlSecondCtrlsBg", 584 - 5, 121 - 5 - 35); // -5 from xy. (margin for sh).
	pnlSecondCtrlsBg.set("width", 196 + 10);
	
	// Declare knobs.
	const knbSecondCtrls = [];
	const knbText = ["Smooth Attack", "Midi Sensitivity", "Half Pedal", "Pedal Noise", "Key Rel. Noise", "Octave", "Semitones"];
	const knbMesuringUnit = ["%", "", "%", "dB", "dB", "", ""];
	for (i = 0; i < knbText.length; i++)
	{
		knbSecondCtrls[i] = Content.addKnob("knbSecondCtrls" + i, 10 - 5, 10 - 5 + (36 + 5) * i);
		knbSecondCtrls[i].set("width", 186 + 10);
		knbSecondCtrls[i].set("height", 36 + 10);
		knbSecondCtrls[i].set("text", knbText[i]);
		knbSecondCtrls[i].set("parentComponent", "pnlSecondCtrlsBg");
		
		if (i == 0) // Smooth Attack.
		{
			
			knbSecondCtrls[i].set("max", 100);
			knbSecondCtrls[i].set("min", 0);
			knbSecondCtrls[i].set("suffix", "%");
			knbSecondCtrls[i].set("defaultValue", 0);
			knbSecondCtrls[i].set("middlePosition", 50);
			knbSecondCtrls[i].set("stepSize", 0.1);
			
		}
		
		if (i == 1) // Midi Sensitivity.
		{
			
			knbSecondCtrls[i].set("max", 100);
			knbSecondCtrls[i].set("min", -100);
			knbSecondCtrls[i].set("suffix", "%");
			knbSecondCtrls[i].set("defaultValue", 0);
			knbSecondCtrls[i].set("middlePosition", 0);
			knbSecondCtrls[i].set("stepSize", 0.1);
			
			
		}
		
		if (i == 2) // Half Pedal.
		{
			
			knbSecondCtrls[i].set("max", 100);
			knbSecondCtrls[i].set("min", 0);
			knbSecondCtrls[i].set("suffix", "%");
			knbSecondCtrls[i].set("defaultValue", 50);
			knbSecondCtrls[i].set("middlePosition", 50);
			knbSecondCtrls[i].set("stepSize", 0.1);
			
			
		}
		
		if (i == 3) // Pedal noise.
		{
			
			knbSecondCtrls[i].set("max", 12);
			knbSecondCtrls[i].set("min", -100);
			knbSecondCtrls[i].set("suffix", "dB");
			knbSecondCtrls[i].set("defaultValue", 0);
			knbSecondCtrls[i].set("middlePosition", 0);
			knbSecondCtrls[i].set("stepSize", 0.1);
			
			
		}
		
		if (i == 4) // Key Rel. Noise.
		{
			
			knbSecondCtrls[i].set("max", 0);
			knbSecondCtrls[i].set("min", -100);
			knbSecondCtrls[i].set("suffix", "dB");
			knbSecondCtrls[i].set("defaultValue", 0);
			knbSecondCtrls[i].set("middlePosition", -12);
			knbSecondCtrls[i].set("stepSize", 0.1);
			
			
		}
		
		if (i == 5) // Octave.
		{
			
			knbSecondCtrls[i].set("max", 4);
			knbSecondCtrls[i].set("min", -4);
			knbSecondCtrls[i].set("defaultValue", 0);
			knbSecondCtrls[i].set("middlePosition", 0);
			knbSecondCtrls[i].set("stepSize", 1);
			
			
		}
		
		if (i == 6) // Semitones.
		{
			
			knbSecondCtrls[i].set("max", 12);
			knbSecondCtrls[i].set("min", -12);
			knbSecondCtrls[i].set("defaultValue", 0);
			knbSecondCtrls[i].set("middlePosition", 0);
			knbSecondCtrls[i].set("stepSize", 1);
			
			
		}
		
	}
	
	// Set panel height.
	for (i = 0; i < knbSecondCtrls.length; i++) 
	{
		
		pnlSecondCtrlsBg.set("height", (knbSecondCtrls[i].get("height") + 4.35) * i);
		
	}
	
}

// Pedal Controls.
namespace pedalControls
{
	
	// Declare panel.
	const pnlPlayPedalControlsBG = Content.addPanel("pnlPlayPedalControlsBG", -5, -5);
	Content.setPropertiesFromJSON("pnlPlayPedalControlsBG",
	{
		"holdIsRightClick": false,
		"popupOnRightClick": false,
		"height": 24.0 + 10,
	});
	
	// Decclare knob.
	const btnPlayPedalControls = [];
	const btnText = ["Fourth", "Soft", "Sost", "Sus"];
	const btnCC = [75, 67, 66, 64];
	for (i = 0; i < 4; i++)
	{
		
		// Declare buttons.
		btnPlayPedalControls.push(Content.addButton("btnPlayPedalControls" + i, 5 + 2 + (36 + 5) * i, pnlPlayPedalControlsBG.get("height") / 2 - 20 / 2));
		btnPlayPedalControls[i].set("text", btnText[i]);
		btnPlayPedalControls[i].set("width", 36);
		btnPlayPedalControls[i].set("height", 20);
		btnPlayPedalControls[i].set("visible", true);
		btnPlayPedalControls[i].set("enabled", true);
		btnPlayPedalControls[i].set("enableMidiLearn", false);
		btnPlayPedalControls[i].set("parentComponent", "pnlPlayPedalControlsBG");
		
	}
	
	// Auto set width.
	for (i = 0; i < btnPlayPedalControls.length + 1; i++)
	{
		pnlPlayPedalControlsBG.set("width", 3 + (36 + 4) * i + 10);
	}
	
	pnlPlayPedalControlsBG.set("x", 800 / 2 - pnlPlayPedalControlsBG.get("width") / 2);
	pnlPlayPedalControlsBG.set("y", 376);
		
}

// Floating preset panel.
namespace flPPanel
{
	
	// Declare handler panel.
    const pnlBPresets0 = Content.addPanel("pnlBPresets0", 0, 0);
    Content.setPropertiesFromJSON("pnlBPresets0", {
    "width": 800,
    "parentComponent": "MainUI",
    "height": 40,
    "y": 545 - 56 - pnlBPresets0.get("height"),
    "holdIsRightClick": 0,
    "popupOnRightClick": 0, 
    "allowDragging": true});
    pnlBPresets0.setDraggingBounds([pnlBPresets0.get("x"), pnlBPresets0.get("y") - pnlBPresets0.get("height") + 6, pnlBPresets0.get("width"), pnlBPresets0.get("height") * 2 - 6]);
    
    // Declare handler panel.
    const pnlBPresets = Content.addPanel("pnlBPresets", 0, 6);
    Content.setPropertiesFromJSON("pnlBPresets", {
    "width": 800,
    "parentComponent": "pnlBPresets0",
    "height": 40 - 6,
    "holdIsRightClick": 0,
    "popupOnRightClick": 0});
    
    // Declare presets text.
	const btnText = ["Concert", "Intimate", "Player", "Pop", "Ambience", "Mighty", "More..."];
	
	// Declare preset buttons.
	const btnW = pnlBPresets.get("width") / btnText.length;
	const btnH = pnlBPresets.get("height") - 6;
	const btnPresets = [];
	for (i = 0; i < btnText.length; i++)
	{
		btnPresets[i] = Content.addButton("btnPresets" + i, 0 + btnW * i, 6);
		btnPresets[i].set("width", btnW);
		btnPresets[i].set("height", btnH);
		btnPresets[i].set("text", btnText[i]);
		btnPresets[i].setValue(0);
		Content.setPropertiesFromJSON("btnPresets" + i, {
	    "parentComponent": "pnlBPresets",
	    "bgColour": 0,
	    "itemColour": 0,
	    "itemColour2": 0,
	    "textColour": 0,
	    "enableMidiLearn": false,
	    "radioGroup": "4",
	    "isVertical": false,
	    "saveInPreset": false});
	}
    
}


namespace appSettings
{
	const btnSettingsObject = Content.addButton("btnSettingsObject", 540, 0);
	btnSettingsObject.set("width", 35);
	btnSettingsObject.set("height", btnSettingsObject.get("width"));
	btnSettingsObject.set("isMomentary", false);
	btnSettingsObject.set("enableMidiLearn", false);
	btnSettingsObject.set("parentComponent", "pnlTopHandler");
	btnSettingsObject.set("defaultValue", 0);
	
}