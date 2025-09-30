namespace Paint
{
    
    // Draw bg image.
    Controls.MainBG.setPaintRoutine(function(g)
    {
    	
    	// Draw image.
    	g.drawImage(BGImgName[0], [-25, 0, this.getLocalBounds(0)[2], this.getLocalBounds(0)[3]], 0, 75);
    	
    });
    
    // Draw panel.
    Controls.pnlMissingSamples.setPaintRoutine(function(g)
    {
    	
    	// Declare assistant variables.
    	var pnlMissingSamplesCornersData = 10;
    	var pnlMissingSamplesShadowsRadius = 2;
    	
    	// Draw first sh.
    	var pnlMissingSamplesShadow1 = Content.createPath();
    	pnlMissingSamplesShadow1.addRoundedRectangle([5, 5, 182, 84], pnlMissingSamplesCornersData);
    	g.drawDropShadowFromPath(pnlMissingSamplesShadow1, [5, 5, 182, 84], Colours.withAlpha(0x000000, 0.25), pnlMissingSamplesShadowsRadius, [0, 0]);
    	
    	// Draw first bg.
    	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
    	g.fillRoundedRectangle([5, 5, 182, 84], pnlMissingSamplesCornersData);
    	
    	// Draw second sh.
    	var pnlMissingSamplesShadow2 = Content.createPath();
    	pnlMissingSamplesShadow2.addRoundedRectangle([10, 10, 172, 74], 5);
    	g.drawDropShadowFromPath(pnlMissingSamplesShadow2, [10, 10, 172, 74], Colours.withAlpha(0x000000, 0.25), pnlMissingSamplesShadowsRadius, [0, 0]);
    	
    	// Draw second bg.
    	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
    	g.fillRoundedRectangle([10, 10, 172, 74], 5);
    	
    	// Draw third bg.
    	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    	g.fillRoundedRectangle([15, 15, 162, 26], 4);
    	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    	g.fillRoundedRectangle([15, 46, 162, 33], 4);
    	
    
    	// Draw title bg and text.
    	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    	g.fillRoundedRectangle([18, 18, 156, 20], 3);
    	g.setColour(Colours.withAlpha(0x000000, 0.80));
    	g.setFont("Rajdhani", 12);
    	g.drawText("Missing samples!", [18, 18, 156, 20]);
    	
    	// Draw fourth bg and throuble reason.
    	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
    	g.fillRoundedRectangle([18, 49, 156, 27], 3);
    	g.setColour(Colours.withAlpha(0x000000, 0.80));
    	g.setFont("Rajdhani", 10);
    	g.drawMultiLineText("Select sample folder into:\n" + "Settings -> Data -> Select samples folder!", [18, 59], 156, "centred", 1.0);
    	
    });
    
    // Draw about panel.
    Controls.pnlAbout.setPaintRoutine(function(g)
   	{
   		
   		// Draw shadows.
   		var pnlshadow = Content.createPath();
   		var cornersSize = 5;
   		pnlshadow.addRoundedRectangle([5, 5, 86, 106], cornersSize);
   		g.drawDropShadowFromPath(pnlshadow, [5, 5, 86, 106], Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);
   		
   		// Draw 1 bg.
   		g.setColour(Colours.withAlpha(0xCECECE, 0.50));
   		g.fillRoundedRectangle([5, 5, 86, 106], 10);
   		
   		// Draw 2 bg.
   		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
   		g.fillRoundedRectangle([10, 10, 76, 96], cornersSize);
   		
   		// Draw about title.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle([13, 13, 70, 14], 3);
   		g.setFont("Rajdhani", 13);
   		g.setColour(Colours.withAlpha(0x000000, 0.80));
   		g.drawAlignedText("About", [13, 13, 70, 14], "centred");
   		
   		// Draw separator line.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
   		g.fillRoundedRectangle([8 + 5, 25 + 5, 70, 1], 0.50);
   		
   		// Draw 4 bg.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle([8 + 5, 29 + 5, 70, 31], 5);
   		
   		// Draw Author && Uploader bg.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle([11 + 5, 32 + 5, 64, 25], 3);
   		
   		// Author, separator line, and Uploader text.
   		g.setColour(Colours.withAlpha(0x000000, 0.80));
   		g.setFont("Rajdhani", 10);
   		g.drawAlignedText("Author: It Used", [11 + 5, 32 + 5, 64, 12], "centred");
   		
   		// Separator.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle([14 + 5, 44 + 5, 58, 1], 0.50);
   		
   		// Text again.
   		g.setColour(Colours.withAlpha(0x000000, 0.80));
   		g.setFont("Rajdhani", 10);
   		g.drawAlignedText("Uploader: dz5", [11 + 5, 44 + 5, 64, 12], "centred");
   		
   		// Draw separator line.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
   		g.fillRoundedRectangle([8 + 5, 63 + 5, 70, 1], 0.50);
   		
   	});
   	
   	// Customize Top handler panel.
   	Controls.pnlTopHandler.setPaintRoutine(function(g)
   	{
   		// Declare shadow path and area.
   		var topHandlerShadowPath = Content.createPath();
   		var topHandlerShadowArea = [this.getLocalBounds(0)[0] * Settings.getZoomLevel(), this.getLocalBounds(0)[1] * Settings.getZoomLevel(), this.getLocalBounds(0)[2] * Settings.getZoomLevel(), this.getLocalBounds(5 / 2)[3] * Settings.getZoomLevel()];
   		topHandlerShadowPath.addRoundedRectangle(topHandlerShadowArea, 10);
   		
   		// Draw blur.
   		g.beginLayer(true);
   		g.gaussianBlur(App.blurAm);
   		g.applyMask(topHandlerShadowPath, topHandlerShadowArea, false);
   		g.endLayer();
   		
   		// Draw shadows.
   		g.beginLayer(false);
   		g.drawDropShadowFromPath(topHandlerShadowPath, topHandlerShadowArea, Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);
   		g.applyMask(topHandlerShadowPath, topHandlerShadowArea, true);
   		g.endLayer();
   	
   		// Draw top handler bg.
   		g.beginLayer(false);
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
   		g.fillRoundedRectangle([0, 0, this.getWidth(), this.getHeight() - 5], {CornerSize: 10, Rounded: [0, 0, 1, 1]});
   		g.endLayer();
   	});
   	
   	// Paint bottom panel
   	Controls.pnlBottomHandler.setPaintRoutine(function(g)
   	{
   		
   		// Draw bg.
   		g.setColour(Colours.black);
   		g.fillRoundedRectangle(this.getLocalBounds(0), {CornerSize: 10, Rounded: [0, 0, 1, 1]});
   		
   	});
   	    
}