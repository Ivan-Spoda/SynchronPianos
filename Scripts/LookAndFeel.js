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
