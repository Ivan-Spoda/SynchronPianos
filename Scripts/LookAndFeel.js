namespace Laf
{
    
    // Draw button.
    Controls.btnMissingSamplesCloseLaf.registerFunction("drawToggleButton", function(g, obj)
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
    		g.fillPath(Paths.missingSamplesClosePath, missingSamplesCloseIconArea);
    		
    	}
    	
    	if (obj.over)
    	{
    	
    		// Draw button bg.
    		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    		g.fillEllipse(obj.area);
    		
    		// Draw button icon.
    		g.setColour(Colours.withAlpha(0x000000, 0.50));
    		g.fillPath(Paths.missingSamplesClosePath, missingSamplesCloseIconArea);
    	
    	}
    	
    	if (obj.down)
    	{
    	
    		// Draw button bg.
    		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
    		g.fillEllipse(obj.area);
    		
    		// Draw button icon.
    		g.setColour(Colours.withAlpha(0x000000, 0.80));
    		g.fillPath(Paths.missingSamplesClosePath, missingSamplesCloseIconArea);
    	
    	}
    
    });
    
    // Draw send report button
   	Controls.btnSendReportLaf.registerFunction("drawToggleButton", function(g, obj)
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
   	
   	// Draw close about button.
   	Controls.btnAboutCloseLaf.registerFunction("drawToggleButton", function(g, obj)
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