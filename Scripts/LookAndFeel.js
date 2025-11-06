namespace MSCloseButtonLaf
{
	
	// Draw button.
    const var btnMissingSamplesCloseLaf = Content.createLocalLookAndFeel();
    Controls.btnMissingSamplesClose.setLocalLookAndFeel(btnMissingSamplesCloseLaf);
    btnMissingSamplesCloseLaf.registerFunction("drawToggleButton", function(g, obj)
    {
    	
    	// Declare assistant variables.
    	var missingSamplesCloseIconArea = [obj.area[0] + 4, obj.area[1] + 4, obj.area[2] - 8, obj.area[3] - 8];
    	
    	if (!obj.down)
    	{
    	
    		// Draw button bg.
    		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    		g.fillEllipse(obj.area);
    		
    		// Draw button icon.
    		g.setColour(Colours.withAlpha(0x000000, 0.50));
    		g.fillPath(ClosePath.CloseIcon, missingSamplesCloseIconArea);
    		
    	}
    	
    	if (obj.over)
    	{
    	
    		// Draw button bg.
    		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    		g.fillEllipse(obj.area);
    		
    		// Draw button icon.
    		g.setColour(Colours.withAlpha(0x000000, 0.50));
    		g.fillPath(ClosePath.CloseIcon, missingSamplesCloseIconArea);
    	
    	}
    	
    	if (obj.down)
    	{
    	
    		// Draw button bg.
    		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
    		g.fillEllipse(obj.area);
    		
    		// Draw button icon.
    		g.setColour(Colours.withAlpha(0x000000, 0.80));
    		g.fillPath(ClosePath.CloseIcon, missingSamplesCloseIconArea);
    	
    	}
    
    });
	
}

namespace SReport
{
	// Draw send report button.
    const var btnSendReportLaf = Content.createLocalLookAndFeel();
    Controls.btnSendReport.setLocalLookAndFeel(btnSendReportLaf);
   	btnSendReportLaf.registerFunction("drawToggleButton", function(g, obj)
   	{
   		
   		// Draw bg.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle(obj.area, 3);
   		
   		// Draw text.
   		g.setColour(Colours.withAlpha(0x000000, 0.80));
   		g.setFont("Rajdhani", 11);
   		g.drawAlignedText("Send Report", obj.area, "centred");
   		
   		if (obj.over)
   		{
   			// Draw bg.
   			g.setColour(Colours.withAlpha(0xFFFFFF, 0.50 / 2));
   			g.fillRoundedRectangle(obj.area, 3);
   			
   			// Draw text.
   			g.setColour(Colours.withAlpha(0x000000, 0.80 / 2));
   			g.setFont("Rajdhani", 11);
   			g.drawAlignedText("Send Report", obj.area, "centred");
   		}
   				
   	});
}
    
namespace CloseAbout  	
{
	
	// Draw close about button.
   	const var btnAboutCloseLaf = Content.createLocalLookAndFeel();
   	Controls.btnAboutClose.setLocalLookAndFeel(btnAboutCloseLaf);
   	btnAboutCloseLaf.registerFunction("drawToggleButton", function(g, obj)
   	{
   		
   		// Draw bg.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle(obj.area, 3);
   		
   		// Draw text.
   		g.setColour(Colours.withAlpha(0x000000, 0.80));
   		g.setFont("Rajdhani", 11);
   		g.drawAlignedText("Close", obj.area, "centred");
   		
   		if (obj.over)
   		{
   			// Draw bg.
   			g.setColour(Colours.withAlpha(0xFFFFFF, 0.50 / 2));
   			g.fillRoundedRectangle(obj.area, 3);
   			
   			// Draw text.
   			g.setColour(Colours.withAlpha(0x000000, 0.80 / 2));
   			g.setFont("Rajdhani", 11);
   			g.drawAlignedText("Close", obj.area, "centred");
   		}
   	});
	
}

//
namespace thVolKnbLaf
{
	
	// Declare Laf object.
	const knbThVolLaf = Content.createLocalLookAndFeel();
	knbThVolLaf.registerFunction("drawRotarySlider", function(g, obj)
	{
		
		// Declare assistant variables.
		var aArea = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
		var CSize = 5;
		var ShPath = Content.createPath();
		ShPath.addRoundedRectangle(aArea, CSize);
		
		// Draw sh.
		g.beginLayer(false);
		g.drawDropShadowFromPath(ShPath, aArea, Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
		g.applyMask(ShPath, aArea, true);
		g.endLayer();
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
		g.fillRoundedRectangle(aArea, CSize);
		
		// Draw slider progress bar bg.
		g.setColour(Colours.withAlpha(0x000000, 0.10));
		g.drawEllipse([obj.area[0] + 8, obj.area[1] + 8, obj.area[2] - 16, obj.area[3] - 16], 1.5);
		
		// Draw slider bg.
		g.setColour(Colours.withAlpha(0x000000, 0.10));
		g.fillEllipse([obj.area[0] + 8 + 2, obj.area[1] + 8 + 2, obj.area[2] - 16 - 4, obj.area[3] - 16 - 4]);
		
		// Draw measuring unit text.
		g.setColour(Colours.withAlpha(0x000000, 0.30));
		g.setFont("Rajdhani", 8);
		
		if (Math.fmod(obj.value, 1) == 0.0 && obj.value < -0.01 && obj.value > -99.9)
		{
			g.drawText(parseInt(obj.value), obj.area);			
		}
		else if (Math.fmod(obj.value, 1) !== 0.0 && obj.value < -0.01 && obj.value > -99.9)
		{
			g.drawText(Engine.doubleToString(obj.value, 1), obj.area);	
		}
		
		if (obj.value > -0.01)
		{
			g.drawText("MAX", obj.area);	
		}
		else if (obj.value < -99.9)
		{
			g.drawText("-Inf", obj.area);
		}
		

		
		var startOffset = 3.15;
		var arcThickness = 1.5;
		var arcWidth = 1.0;
		
		//White arc
		
		// Add the arc with the given area and its offsets in radian (0 ... 2*PI)
		var p1 = Content.createPath();
		p1.addArc(obj.area, -3.15, 3.15);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		    
		// this new method returns the scaled bounds with the correct ratio
		var pathArea = p1.getBounds(0);
		pathArea[0] = pathArea[0];
		pathArea[1] = pathArea[1];
		
		// draws the arc (use the area from above to avoid weird rescaling)
		g.drawPath(p1, pathArea, 1.5);
		      
		//Blue arc
		var p2 = Content.createPath();
		var ObjID = obj.id;
		var normalizedValue = Content.getComponent(ObjID).getValueNormalized();
		
		// calculate the end radian from the current value
		var endOffset = -startOffset + 2 * startOffset * normalizedValue;
		
		// make sure the zero value draws a tiny fraction of the arc
		endOffset = Math.max(endOffset, -startOffset);
		// Add the arc with the given area and its offsets in radian (0 ... 2*PI)
		p2.addArc([0, 0, 1, 1], -startOffset, endOffset);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		
		// this new method returns the scaled bounds with the correct ratio
		pathArea = p2.getBounds(obj.area[2] - 16);
		pathArea[0] = pathArea[0] + 8;
		pathArea[1] = pathArea[1] + 8;
		
		// draws the arc (use the area from above to avoid weird rescaling)
		g.drawPath(p2, pathArea, arcThickness);
		 
	});
	
	// Apply Laf object.
	thVolKnb.knbThVol.setLocalLookAndFeel(knbThVolLaf);
	
}

// Paint VU Meter.
namespace VUMeterLaf
{
  const fltPMLaf = Content.createLocalLookAndFeel();
  VUMeter.fltPM.setLocalLookAndFeel(fltPMLaf);

  fltPMLaf.registerFunction("drawMatrixPeakMeter", function(g, obj)
  {
    
    // Declare assistant variables.
    var CSize = 5;
    var a = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
    var ShadowPath = Content.createPath();
    ShadowPath.addRoundedRectangle(a, CSize);
    
    // Draw sh.
    g.beginLayer(false);
    g.drawDropShadowFromPath(ShadowPath, a, Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
    g.applyMask(ShadowPath, a, true);
    g.endLayer();
    
    // Draw bg.
    g.setColour(Colours.withAlpha(0xCECECE, 0.20));
    g.fillRoundedRectangle(a, CSize);
    
    // Draw peaks L.
    g.setColour(Colours.withAlpha(0xFFFFFF, Math.range(obj.peaks[0] * 10, 0.0, 0.50)));
    g.fillRoundedRectangle([5 + 3, 5 + 3, Math.range(obj.peaks[0] * 80, 2, a[2] - 6), 8], obj.peaks[0] > 0.50 ? CSize / 1.5 : CSize / 2);
    g.setFont("Rajdhani", 6);
    if (Engine.getDecibelsForGainFactor(obj.peaks[0]) < 0.01)
    {
      
      // Draw common numberic db.
      g.setColour(Colours.withAlpha(0x000000, 0.30));
      g.fillRoundedRectangle([5 + 89, a[1] + 3, 14, 8], obj.peaks[0] > 0.50 ? CSize / 1.5 : CSize / 2);
  
      // Draw co
      g.setColour(Colours.withAlpha(0xFFFFFF, Math.range(obj.peaks[0], 0.50, 0.80)));
      if (Engine.getDecibelsForGainFactor(obj.peaks[0]) == -100.0)
      {
        
        // Draw -inf.
        g.drawText("-Inf", [5 + 89, a[1] + 3, 14, 8]);
      }
      else
      {
        g.drawText(Engine.doubleToString(Engine.getDecibelsForGainFactor(obj.peaks[0]), 1), [5 + 89, a[1] + 3, 14, 8]);
      }
    }
    else
    {
      
      // Draw common numberic db.
      g.setColour(Colours.withAlpha(0xFF0000, 0.30));
      g.fillRoundedRectangle([5 + 89, a[1] + 3, 14, 8], obj.peaks[0] > 0.50 ? CSize / 1.5 : CSize / 2);
      // Draw db.
      g.setColour(Colours.withAlpha(0xFF8080, 1.00));
      g.drawText(Engine.doubleToString(Engine.getDecibelsForGainFactor(obj.peaks[0]), 1), [5 + 89, a[1] + 3, 14, 8]);
            
    }
    
    // Draw peaks R.
    g.setColour(Colours.withAlpha(0xFFFFFF, Math.range(obj.peaks[1] * 10, 0.0, 0.50)));
    g.fillRoundedRectangle([5 + 3, 5 + 3 + 8 + 3, Math.range(obj.peaks[1] * 80, 2, a[2] - 6), 8], obj.peaks[1] > 0.50 ? CSize / 1.5 : CSize / 2);
    g.setFont("Rajdhani", 6);
    if (Engine.getDecibelsForGainFactor(obj.peaks[1]) < 0.01)
    {
      
      // Draw common numberic db.
      g.setColour(Colours.withAlpha(0x000000, 0.30));
      g.fillRoundedRectangle([5 + 89, a[1] + 3 + 8 + 3, 14, 8], obj.peaks[1] > 0.50 ? CSize / 1.5 : CSize / 2);
      
      // Draw co
      g.setColour(Colours.withAlpha(0xFFFFFF, Math.range(obj.peaks[0], 0.50, 0.80)));
      if (Engine.getDecibelsForGainFactor(obj.peaks[1]) == -100.0)
      {
        
        // Draw -inf.
        g.drawText("-Inf", [5 + 89, a[1] + 3 + 8 + 3, 14, 8]);
      }
      else
      {
        g.drawText(Engine.doubleToString(Engine.getDecibelsForGainFactor(obj.peaks[1]), 1), [5 + 89, a[1] + 3 + 8 + 3, 14, 8]);
      }
    }
    else
    {
      
      // Draw common numberic db.
      g.setColour(Colours.withAlpha(0xFF0000, 0.30));
      g.fillRoundedRectangle([5 + 89, a[1] + 3 + 8 + 3, 14, 8], obj.peaks[1] > 0.50 ? CSize / 1.5 : CSize / 2);
      // Draw db.
      g.setColour(Colours.withAlpha(0xFF8080, 1.00));
      g.drawText(Engine.doubleToString(Engine.getDecibelsForGainFactor(obj.peaks[1]), 1), [5 + 89, a[1] + 3 + 8 + 3, 14, 8]);

            
    }
    
    // Set separator colour.
    g.setColour(Colours.withAlpha(0x000000, 0.30));
    g.fillRoundedRectangle([5 + 86, 5 + 1.5, 1, 21.5], CSize / 10);
    
  });
}

namespace btnSVendorLaf
{
	
	// Create Laf object.
	const btnVendorLaf = Content.createLocalLookAndFeel();
	
	// Apply Laf for each component.
	for (i in vSelector.btnVendor)
	{
		i.setLocalLookAndFeel(btnVendorLaf);
	}
	
	// Start Draw.
	btnVendorLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		
		// Declare assistant variables.		
		var CSize = 5;
		var a = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
		var Shpath = Content.createPath(); // Declare buttons sh path.
		Shpath.addRoundedRectangle(a, CSize / 2);
		
		// Draw shadows.
		g.beginLayer(false);
		g.drawDropShadowFromPath(Shpath, a, Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
		g.applyMask(Shpath, a, true);
		g.endLayer();
		
		// Draw pseudo state.
		if (obj.value && obj.enabled)
		{
			// Draw buttons bg.
			g.setColour(Colours.withAlpha(0xCECECE, obj.over ? 0.8 : 0.5));
			g.fillRoundedRectangle(a, CSize / 2);
			g.setFont("Rajdhani", 14);
			g.setColour(Colours.withAlpha(0x000000, obj.over ? 0.8 : 1.00));
			g.drawMultiLineText(obj.text, [a[0], a[3] / 2 + 2.5], 73, "centred", 0.5);
		}
		else if (!obj.value && obj.enabled)
		{
			
			// Draw buttons bg.
			g.setColour(Colours.withAlpha(0xCECECE, obj.over ? 0.5 : 0.20));
			g.fillRoundedRectangle(a, CSize / 2);
			g.setFont("Rajdhani", 14);
			g.setColour(Colours.withAlpha(0x000000, obj.over ? 0.80 : 1.00));
			g.drawMultiLineText(obj.text, [a[0], a[3] / 2 + 2.5], 73, "centred", 0.5);
			
		}
		
		if (!obj.enabled)
		{
	
			// Draw buttons bg.
			g.setColour(Colours.withAlpha(0xCECECE, 0.10));
			g.fillRoundedRectangle(a, CSize / 2);
			g.setFont("Rajdhani", 14);
			g.setColour(Colours.withAlpha(0x000000, 0.50));
			g.drawMultiLineText(obj.text, [a[0], a[3] / 2 + 2.5], 73, "centred", 0.5);
			
		}
		
		// Draw separator.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.25));
		g.fillRoundedRectangle([3 + 5, a[3] / 2 + 5, 67, 1], CSize / 10);
		
	});
	
}

// Draw select vendor close buttom.
namespace VSCloseLaf
{
	
	// Declare Laf object.
	const btnVendorSCloseLaf = Content.createLocalLookAndFeel();
	vSelector.btnVendorSClose.setLocalLookAndFeel(btnVendorSCloseLaf);
	btnVendorSCloseLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		
		// Declare assistant variasbles.
		var a = obj.area;
		var IconSize = [obj.area[0] + 4, obj.area[1] + 4, obj.area[2] - 8, obj.area[3] - 8]; 
		
		// Separate pseudo states.
		if (!obj.down)
		{
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
			g.fillEllipse(obj.area);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.50));
			g.fillPath(ClosePath.CloseIcon, IconSize);
		}
		
		// On button hover.
		if (obj.over)
		{
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
			g.fillEllipse(obj.area);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.50));
			g.fillPath(ClosePath.CloseIcon, IconSize);
		}
		
		// On button pressed.
		if (obj.down)
		{
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
			g.fillEllipse(obj.area);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.80));
			g.fillPath(ClosePath.CloseIcon, IconSize);
		}

	});
	
}

// Show/hide vendors panel button Laf.
namespace selectVendorMenuLaf
{
	
	// Create Laf object.
	const btnShowVendorsLaf = Content.createLocalLookAndFeel();
	selectVendorMenu.btnShowVendors.setLocalLookAndFeel(btnShowVendorsLaf);
	
	// Draw button.
	btnShowVendorsLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		 
		// Declare assistant variables.
		var a = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
		var iconWH = 23;
		var iconXY = iconWH / 2;
		var iconArea = [obj.area[0] + iconXY, obj.area[1] + iconXY, obj.area[2] - iconWH, obj.area[3] - iconWH];
		var CSize = 5;
		var Shpath = Content.createPath();
		Shpath.addRoundedRectangle(a, CSize);
		
		// Draw shadow.
		g.beginLayer(false);
		g.drawDropShadowFromPath(Shpath, a, Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
		g.applyMask(Shpath, a, true);
		g.endLayer();
		
		if (obj.value == false)
		{
		
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.20));
			g.fillRoundedRectangle(a, CSize);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.50));
			g.fillPath(pianoSelect.PianoKeys, iconArea);
		}
		
		if (obj.over && obj.value == false)
		{
			
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.25));
			g.fillRoundedRectangle(a, CSize);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.55));
			g.fillPath(pianoSelect.PianoKeys, iconArea);
		}
		
		if (obj.value == true)
		{
			
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.70));
			g.fillRoundedRectangle(a, CSize);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.70));
			g.fillPath(pianoSelect.PianoKeys, iconArea);
		}
		
		if (obj.over && obj.value == true)
		{
			
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.25));
			g.fillRoundedRectangle(a, CSize);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.55));
			g.fillPath(pianoSelect.PianoKeys, iconArea);
		}
				
	});	
	 
}

namespace resizeControlDraw
{
	
	// Create Laf object and start draw.
	const var cmbResizeLaf = Content.createLocalLookAndFeel();
	
	// Set size of popup.
	cmbResizeLaf.registerFunction("getIdealPopupMenuItemSize", function(obj)
	{		 
		// "return[w, h];" for set W/H sise of popup.
		return [25, 15];
	});
	
	// Draw combo box
	cmbResizeLaf.registerFunction("drawComboBox", function(g, obj)
	{
		
		// Declare areas.
		var scalebtnArea = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
		var scalebtnCornersSize = 5;
		var scalebtnTextBgArea = [obj.area[0] + 30, obj.area[1] + 10, obj.area[2] - 40, obj.area[3] - 21];
		var scalebtnResizeIconWH = 24;
		var scalebtnResizeIconXY = scalebtnResizeIconWH / 2;
		var scalebtnPathArea = [obj.area[0] + scalebtnResizeIconXY, obj.area[1] + scalebtnResizeIconXY, obj.area[2] - scalebtnResizeIconWH - 35, obj.area[3] - scalebtnResizeIconWH];
		var scalebtnTextArea = [obj.area[0] + 10, obj.area[1], obj.area[2], obj.area[3]];
		
		// Declare shadow path.
		var scalebtnShadowPath = Content.createPath();
		scalebtnShadowPath.addRoundedRectangle(obj.area, scalebtnCornersSize);
			
		// Draw shadow.
		g.beginLayer(false);
		g.drawDropShadowFromPath(scalebtnShadowPath, scalebtnArea, Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
		g.applyMask(scalebtnShadowPath, scalebtnArea, true);
		g.endLayer();
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xCECECE, obj.hover ? 0.45 : 0.20));
		g.fillRoundedRectangle(scalebtnArea, scalebtnCornersSize);
		
		// Draw icon.
		g.setColour(Colours.withAlpha(0x000000, obj.hover ? 0.80 : 0.50));
		g.fillPath(resizeIcon.resizeIconPathData, scalebtnPathArea);
		
		// Draw text bg.
		g.setColour(Colours.withAlpha(0x000000, obj.hover ? 0.50 : 0.20));
		g.fillRoundedRectangle(scalebtnTextBgArea, scalebtnCornersSize / 2);
		
		g.setFont("Rajdhani", 15);
		g.setColour(Colours.withAlpha(0xCECECE, obj.hover ? 0.80 : 0.50));
		g.drawAlignedText(obj.text, scalebtnTextArea, "centred");
		
	});
	
	// Draw popup bg.
	cmbResizeLaf.registerFunction("drawPopupMenuBackground", function(g, obj)
	{
		
		// Declare assistant variables.
		var a = [0, 0, obj.width, obj.height];
		var CSize = 5;
		
		// Draw bg.
		g.fillAll(Colours.black);
		g.setColour(0xCECECECE);
		g.fillRoundedRectangle(a, CSize);	
		
	});
	
	// Draw popup items style.
	cmbResizeLaf.registerFunction("drawPopupMenuItem", function(g, obj)
	{
		
	    if(obj.isTicked)
	    {
			
			// Draw ticked style.
	        g.setColour(Colours.withAlpha(0xffffff, 0.80));
	        g.fillEllipse([obj.area[0] + obj.area[3] / 3, obj.area[1] + obj.area[3] / 3, obj.area[3] / 3, obj.area[3] / 3]);
	        
	        // Set text style.
	        g.setColour(Colours.withAlpha(0xffffff, 1));
	       	g.setFont("Rajdhani", 15);
	       	g.drawAlignedText(obj.text, obj.area, "centred");
	    }
	    
	    if(obj.isHighlighted)
	    {
	        g.setColour(Colours.withAlpha(0xcecece, 0.20));
	        g.fillRect(obj.area);
	        
	        // Draw highlighted text
	        g.setColour(Colours.withAlpha(0xffffff, 0.80));
	      	g.setFont("Rajdhani", 15);
	      	g.drawAlignedText(obj.text, obj.area, "centred");
	    }
	    
	    g.setColour(Colours.withAlpha(0xffffff, 0.5));
		g.setFont("Rajdhani", 15);
		g.drawAlignedText(obj.text, obj.area, "centred");
	});
	
	resizeControl.cmbResize.setLocalLookAndFeel(cmbResizeLaf);
	
}

// Tab buttons laf.
namespace mainTabButtonsLaf
{
	
	// Declare Laf object.
	const btnTabLaf = Content.createLocalLookAndFeel();
	btnTabLaf.registerFunction("drawToggleButton", function(g, obj)
	{
	
		var a = obj.area;
		var CSize = 10;
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, obj.value || obj.over ? 0.20 : 0.10));
		g.fillRoundedRectangle(a, CSize);
		
		// Draw text.
		g.setColour(Colours.withAlpha(0xCECECE, obj.value || obj.over ? 1 : 0.50));
		g.setFont("Rajdhani", 15);
		g.drawText(obj.text, a);
		
	});
	
	// Apply Laf object.
	for (i in mainTabControls.btnTab)
	{
		i.setLocalLookAndFeel(btnTabLaf);
	}
		
}

// Main controls knobs.
namespace playMainCtrlsLaf
{
	
	const var mainCtrlsLaf = Content.createLocalLookAndFeel();	
	mainCtrlsLaf.registerFunction("drawRotarySlider", function(g, obj)
	{
	  // Draw slider progress bar bg.
	  g.setColour(Colours.withAlpha(0xCECECE, 0.20));
	  g.drawEllipse([obj.area[0] + 2 + 5, obj.area[1] + 2 + 5, obj.area[2] - 4 - 10, obj.area[3] - 4 - 10], 4);
	  
	  
	  // Draw slider bg.
	  g.setColour(Colours.withAlpha(0xCECECE, 0.20));
	  g.fillEllipse([obj.area[0] + 8 + 5, obj.area[1] + 8 + 5, obj.area[2] - 16 - 10, obj.area[3] - 16 - 10]);
	  
	  // Draw measuring unit text.
	  g.setColour(Colours.withAlpha(0xCECECE, 1));
	  g.setFont("Rajdhani", 16 + 4);
	  g.drawText(obj.text, obj.area);
	  
	  var startOffset = 3.15;
	  var arcThickness = 4;
	  var arcWidth = 1.0;
	  
	  // Add the arc with the given area and its offsets in radian (0 ... 2*PI).
	  var p1 = Content.createPath();
	  p1.addArc(obj.area, -3.15, 3.15);
	  g.setColour(Colours.withAlpha(0xCECECE, 0.20));
	      
	  // this new method returns the scaled bounds with the correct ratio.
	  var pathArea = p1.getBounds(0);
	  pathArea[0] = pathArea[0];
	  pathArea[1] = pathArea[1];
	  
	  // draws the arc (use the area from above to avoid weird rescaling).
	  g.drawPath(p1, pathArea, 4);
	        
	  // Arc.
	  var p2 = Content.createPath();
	  var objID = obj.id;
	  var normalizedValue = Content.getComponent(objID).getValueNormalized();
	  
	  // calculate the end radian from the current value.
	  var endOffset = -startOffset + 2 * startOffset * normalizedValue;
	  
	  // make sure the zero value draws a tiny fraction of the arc.
	  endOffset = Math.max(endOffset, -startOffset);
	  // Add the arc with the given area and its offsets in radian (0 ... 2*PI).
	  p2.addArc([0, 0, 1, 1], -startOffset, endOffset);
	  g.setColour(Colours.withAlpha(0xcecece, 1));
	  
	  // this new method returns the scaled bounds with the correct ratio.
	  pathArea = p2.getBounds(obj.area[2] - 10 - 4);
	  pathArea[0] = pathArea[0] + 2 + 5;
	  pathArea[1] = pathArea[1] + 2 + 5;
	  
	  // draws the arc (use the area from above to avoid weird rescaling).
	  g.drawPath(p2, pathArea, arcThickness);
	  
	});
	
	// Apply laf object.
	for (i in mainCtrls.knbMainCtrl)
	{
		i.setLocalLookAndFeel(mainCtrlsLaf);
	}	
	
}

// Draw second controls.
namespace playSecondCtrlsLaf
{
	
	// Declare Laf object.
	const secondCtrlsLaf = Content.createLocalLookAndFeel();
	secondCtrlsLaf.registerFunction("drawRotarySlider", function(g, obj)
	{
		
		//Console.print();
		
		// Declare assistant variables.
		var a = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
		var CSize = 10;
		var shPath = Content.createPath();
		shPath.addRoundedRectangle(a, CSize);
		
		// Draw shadow.
		g.beginLayer(false);
		g.drawDropShadowFromPath(shPath, a, Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
		g.applyMask(shPath, a, true);
		g.endLayer();
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.10));
		g.fillRoundedRectangle(a, CSize);
		
		// Draw slider bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.10));
		g.fillRoundedRectangle([a[0] + 5, a[3] - 5, a[2] - 10, 6], CSize / 4);
		
		// Draw slider progess.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle([a[0] + 5, a[3] - 5, obj.valueNormalized * 170 + 6, 6], CSize / 4);
		//Console.print(trace(obj));
		
		// Draw title.
		g.setFont("Rajdhani", 15);
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.10));
		g.fillRoundedRectangle([a[0] + 5, a[1] + 5, 1.5 + secondCtrls.knbText[obj.id.replace("knbSecondCtrls")].length * 6, 16], CSize / 2);
		g.setColour(Colours.withAlpha(0xCECECE, 1));
		g.drawText(secondCtrls.knbText[obj.id.replace("knbSecondCtrls")], [a[0] + 5, a[1] + 5, secondCtrls.knbText[obj.id.replace("knbSecondCtrls")].length * 6, 16]);
		
		// Draw value.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.10));
		g.fillRoundedRectangle([a[2] - 35, a[1] + 5, 35, 16], CSize / 2);
		g.setColour(Colours.withAlpha(0xCECECE, 1));
		g.drawText(Math.fmod(obj.value, 1) == 0.0 ? parseInt(obj.value) + secondCtrls.knbMesuringUnit[obj.id.replace("knbSecondCtrls")] : Engine.doubleToString(obj.value, 1) + secondCtrls.knbMesuringUnit[obj.id.replace("knbSecondCtrls")], [a[2] - 35, a[1] + 5, 35, 16]);
		
		//Console.print(secondCtrls.knbText[obj.id.replace("knbSecondCtrls")].length);
		
	});
	
	for (i in secondCtrls.knbSecondCtrls)
	{
		i.setLocalLookAndFeel(secondCtrlsLaf);
	}
	
}

// Draw pedal buttons.
namespace playPedalControls
{
	
	// Declare Laf object.
	const btnPlayPedalControlsLaf = Content.createLocalLookAndFeel();
	btnPlayPedalControlsLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		
		var a = obj.area;
		var CSize = 10;
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, obj.enabled ? (obj.value ? (obj.over ? 0.25 : 0.2) : (obj.over ? 0.2 : 0.1)) : 0.05));
		g.fillRoundedRectangle(a, CSize);
		//Console.print(trace(obj));
		
		// Draw text.
		g.setColour(Colours.withAlpha(0xCECECE, obj.enabled ? (obj.value ? (obj.over ? 1 : 0.8) : (obj.over ? 0.8 : 0.5)) : 0.25));
		g.setFont("Rajdhani", 15);
		g.drawText(obj.text, a);
		
	});
	
	// Apply Laf object.
	for (i in pedalControls.btnPlayPedalControls)
	{
		i.setLocalLookAndFeel(btnPlayPedalControlsLaf);
	}
	
}

// Draw buttons used at bottom preset panel.
namespace presetsButtonLaf
{
	
	// Declare Laf object.
	const btnPresetsLaf = Content.createLocalLookAndFeel();
	btnPresetsLaf.registerFunction("drawToggleButton", function(g, obj)
	{
		 
		// Declare assistant variables.
		var a = [obj.area[0] + 3, obj.area[1], obj.area[2] - 6, obj.area[3] - 4];
		
		// Set font.
		g.setFont("Rajdhani", 24);
		
		// Draw bg.
		if (obj.value)
		{
			
			// Draw bg
			g.setColour(Colours.withAlpha(0xFFFFFF, obj.over ? 0.08 : 0.05));
			g.fillRoundedRectangle(a, 5);
			
			// Draw text.
			g.setColour(Colours.withAlpha(0xCECECE, obj.over ? 0.9 : 0.8));
			g.drawText(obj.text, a);
			
		}
		else
		{
			
			// Draw bg
			g.setColour(Colours.withAlpha(0xFFFFFF, obj.over ? 0.05 : 0));
			g.fillRoundedRectangle(a, 5);
			
			// Draw text.
			g.setColour(Colours.withAlpha(0xCECECE, obj.over ? 0.6 : 0.5));
			g.drawText(obj.text, a);
			
		}

	});
	
	// Apply laf object.
	for (i in flPPanel.btnPresets)
	{
		i.setLocalLookAndFeel(btnPresetsLaf);
	}
	
}

// Settings object Laf.
namespace settingsObjPaint
{
	
	const btnSettingsObjectLaf = Content.createLocalLookAndFeel();
	btnSettingsObjectLaf.registerFunction("drawToggleButton", function(g, obj)
	{
	
		// Declare areas.
		var settingsButtonArea = [obj.area[0] + 5, obj.area[1] + 5, obj.area[2] - 10, obj.area[3] - 10];
		var settingsButtonResizeIconWH = 23;
		var settingsButtonResizeIconXY = settingsButtonResizeIconWH / 2;
		var settingsButtonPathArea = [obj.area[0] + settingsButtonResizeIconXY, obj.area[1] + settingsButtonResizeIconXY, obj.area[2] - settingsButtonResizeIconWH, obj.area[3] - settingsButtonResizeIconWH];
	
		// Declare shadow path.
		var settingsButtonShadowPath = Content.createPath();
		settingsButtonShadowPath.addRoundedRectangle(obj.area, 5);
		
		// Draw shadow.
		g.beginLayer(false);
		g.drawDropShadowFromPath(settingsButtonShadowPath, settingsButtonArea, Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
		g.applyMask(settingsButtonShadowPath, settingsButtonArea, true);
		g.endLayer();
		
		
		if (obj.value == false)
		{
		
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.20));
			g.fillRoundedRectangle(settingsButtonArea, 5);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.50));
			g.fillPath(settingsPathIcon.settingsIconPathData, settingsButtonPathArea);
		}
		
		if (obj.over && obj.value == false)
		{
			
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.25));
			g.fillRoundedRectangle(settingsButtonArea, 5);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.55));
			g.fillPath(settingsPathIcon.settingsIconPathData, settingsButtonPathArea);
		}
		
		if (obj.value == true)
		{
			
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.70));
			g.fillRoundedRectangle(settingsButtonArea, 5);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.70));
			g.fillPath(settingsPathIcon.settingsIconPathData, settingsButtonPathArea);
		}
		
		if (obj.over && obj.value == true)
		{
			
			// Draw button bg.
			g.setColour(Colours.withAlpha(0xcecece, 0.25));
			g.fillRoundedRectangle(settingsButtonArea, 5);
			
			// Draw button icon.
			g.setColour(Colours.withAlpha(0x000000, 0.55));
			g.fillPath(settingsPathIcon.settingsIconPathData, settingsButtonPathArea);
		}
		
	});
	
	appSettings.btnSettingsObject.setLocalLookAndFeel(btnSettingsObjectLaf);
	
}