namespace BGIcon
{
	// Draw bg image.
	Controls.MainBG.setPaintRoutine(function(g)
	{
		
		// Draw image.
		g.drawImage(BGImgName[App.setImgIndex], [-25, 0, this.getLocalBounds(0)[2], this.getLocalBounds(0)[3]], 0, 0); // 75 offset.
		
	});
	
}

// Missing samples
namespace MissingSamples
{
	// Draw panel.
    Controls.pnlMissingSamples.setPaintRoutine(function(g)
    {
    	
    	// Declare assistant variables.
    	var pnlMissingSamplesCornersData = 10;
    	var pnlMissingSamplesShadowsRadius = 2;
    	var a = [this.getLocalBounds(5), this.getLocalBounds(10)];
    	var pnlMissingSamplesShadow1 = Content.createPath();
    	pnlMissingSamplesShadow1.addRoundedRectangle([a[0][0], a[0][1], a[0][2], a[0][3]], pnlMissingSamplesCornersData);
    	
   		// Draw blur.
   		g.beginLayer(true);
   		g.gaussianBlur(App.blurAm);
   		g.applyMask(pnlMissingSamplesShadow1, [a[0][0] * Settings.getZoomLevel(), a[0][1] * Settings.getZoomLevel(), a[0][2] * Settings.getZoomLevel(), a[0][3] * Settings.getZoomLevel()], false);
   		g.endLayer();
    	
    	// Draw first sh.
    	g.drawDropShadowFromPath(pnlMissingSamplesShadow1, [a[0][0], a[0][1], a[0][2], a[0][3]], Colours.withAlpha(0x000000, 0.25), pnlMissingSamplesShadowsRadius, [0, 0]);
    	
    	// Draw first bg.
    	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
    	g.fillRoundedRectangle([a[0][0], a[0][1], a[0][2], a[0][3]], pnlMissingSamplesCornersData);
    	
    	// Draw second sh.
    	var pnlMissingSamplesShadow2 = Content.createPath();
    	pnlMissingSamplesShadow2.addRoundedRectangle([a[1][0], a[1][1], a[1][2], a[1][3]], 5);
    	g.drawDropShadowFromPath(pnlMissingSamplesShadow2, [a[1][0], a[1][1], a[1][2], a[1][3]], Colours.withAlpha(0x000000, 0.25), pnlMissingSamplesShadowsRadius, [0, 0]);
    	
    	// Draw second bg.
    	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
    	g.fillRoundedRectangle([a[1][0], a[1][1], a[1][2], a[1][3]], 5);
    	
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
    
}

namespace AboutPanel
{
	// Draw about panel.
    Controls.pnlAbout.setPaintRoutine(function(g)
   	{
   		
   		// Declare assistant variables.
   		var pnlshadow = Content.createPath();
   		var cornersSize = 5;
   		pnlshadow.addRoundedRectangle([5, 5, 86, 106], cornersSize);
   		
   		// Draw blur.
   		g.beginLayer(true);
   		g.gaussianBlur(App.blurAm);
   		g.applyMask(pnlshadow, [5 * Settings.getZoomLevel(), 5 * Settings.getZoomLevel(), 86 * Settings.getZoomLevel(), 106 * Settings.getZoomLevel()], false);
   		g.endLayer();
   		
   		// Draw sh 1.
   		g.beginLayer(false);
   		g.drawDropShadowFromPath(pnlshadow, [5, 5, 86, 106], Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);
   		g.applyMask(pnlshadow, [5 * Settings.getZoomLevel(), 5 * Settings.getZoomLevel(), 86 * Settings.getZoomLevel(), 106 * Settings.getZoomLevel()], true);
   		g.endLayer();
   		
   		// Draw 1 bg.
   		g.setColour(Colours.withAlpha(0xCECECE, 0.50));
   		g.fillRoundedRectangle([5, 5, 86, 106], 10);
   		
   		// Draw sh 2.
   		g.drawDropShadowFromPath(pnlshadow, [10, 10, 76, 96], Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
   		
   		// Draw 2 bg.
   		g.setColour(Colours.withAlpha(0xCECECE, 0.50));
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
   	
}

// Draw top handler0.
namespace TopHandler0
{
	
	// Customize Top handler panel.
   	Controls.pnlTopHandler0.setPaintRoutine(function(g)
   	{
   		
   		// Declare shadow path and area.
   		var topHandlerShadowPath = Content.createPath();
   		var topHandlerShadowArea = [this.getLocalBounds(0)[0] * Settings.getZoomLevel(), this.getLocalBounds(0)[1] * Settings.getZoomLevel(), this.getLocalBounds(0)[2] * Settings.getZoomLevel(), this.getLocalBounds(5 / 2)[3] * Settings.getZoomLevel()];
   		topHandlerShadowPath.addRoundedRectangle(topHandlerShadowArea, {CornerSize: 10, Rounded: [0, 0, 1, 1]});
   		
   		// Draw blur.
   		g.beginLayer(true);
   		g.gaussianBlur(App.blurAm);
   		g.applyMask(topHandlerShadowPath, topHandlerShadowArea, false);
   		g.endLayer();
   		
   	});
	
}

// Draw top handler.
namespace TopHandler
{
	
	// Customize Top handler panel.
   	Controls.pnlTopHandler.setPaintRoutine(function(g)
   	{
   		
   		// Declare shadow path and area.
   		var topHandlerShadowPath = Content.createPath();
   		var topHandlerShadowArea = [this.getLocalBounds(0)[0] * Settings.getZoomLevel(), this.getLocalBounds(0)[1] * Settings.getZoomLevel(), this.getLocalBounds(0)[2] * Settings.getZoomLevel(), this.getLocalBounds(5 / 2)[3] * Settings.getZoomLevel()];
   		topHandlerShadowPath.addRoundedRectangle(topHandlerShadowArea, {CornerSize: 10, Rounded: [0, 0, 1, 1]});
   		
   		// Draw shadows.
   		g.beginLayer(false);
   		g.drawDropShadowFromPath(topHandlerShadowPath, topHandlerShadowArea, Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);
   		g.applyMask(topHandlerShadowPath, topHandlerShadowArea, true);
   		g.endLayer();
   		
   		// Draw top handler bg.
   		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
   		g.fillRoundedRectangle([0, 0, this.getWidth(), this.getHeight() - 5], {CornerSize: 10, Rounded: [0, 0, 1, 1]});
   		
   	});
   	
   	// Paint bottom panel
   	Controls.pnlBottomHandler.setPaintRoutine(function(g)
   	{
   		
   		// Draw bg.
   		g.setColour(Colours.black);
   		g.fillRoundedRectangle(this.getLocalBounds(0), {CornerSize: 10, Rounded: [0, 0, 1, 1]});
   		
   	});
	
}

namespace VHistogramPainting
{
    VHistogram.pnlVelocityHistogram.setPaintRoutine(function(g)
    {
	
		// Declare assistant variables.
        var velocityData = VHistogram.getVelocityData();
        var CornersSize = 5;
        var a = this.getLocalBounds(5);
        var Shadowpath = Content.createPath();
        Shadowpath.addRoundedRectangle(a, CornersSize);
        
        // Draw shadows.
        g.beginLayer(false);
        g.drawDropShadowFromPath(Shadowpath, a, Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
        g.applyMask(Shadowpath, a, true);
        g.endLayer();
        
        // Draw background.
        g.setColour(Colours.withAlpha(0xCECECE, 0.20));
        g.fillRoundedRectangle(a, CornersSize);
        
        // Draw velocity bars.
        var barWidth = 1;
        var areaHeight = a[3]; // Full height.
        
        for (i = 0; i < velocityData.length; i++) 
        {
            if (velocityData[i] > 0) 
            {
                // Calculare bar height.
                var barHeight = 1 + velocityData[i];
                
                // PosY: mid position - half height (bipolar view).
                var centerY = this.getLocalBounds(0)[3] / 2; // Do not reduce getted value (0). Because dividing by 2 will not give a ideal middle position value.
                var y = centerY - (barHeight / 2);
                
               	g.setColour(Colours.withAlpha(0x000000, Math.range(velocityData[i] / 5, 0.00, 0.50))); // divide by 5 is a fade opacity speed.
                
                g.fillRoundedRectangle([a[0] + i, y, barWidth, barHeight], barWidth / 1.5);
            }
        }
        
        // Draw velocity numbers and lines.
        g.setColour(Colours.withAlpha(0x000000, 0.25));
        g.setFont("Rajdhani", 8);
        
        // 0
        g.drawText("0", [5, 22, 7, 8]);
        
        // 24
        g.drawText("24", [5 + 25, 22, 10, 8]);
        g.fillRoundedRectangle([5 + 25, 7, 1, 21], 0.50);
        
        // 56
        g.drawText("56", [5 + 56, 22, 10, 8]);
        g.fillRoundedRectangle([5 + 56, 7, 1, 21], 0.50);
        
        // 89
        g.drawText("89", [5 + 89, 22, 10, 8]);
        g.fillRoundedRectangle([5 + 89, 7, 1, 21], 0.50);
        
        // 109
        g.drawText("109", [5 + 109, 22, 12, 8]);
        g.fillRoundedRectangle([5 + 109, 7, 1, 21], 0.50);
    });
}
   	   
namespace vSelectorPaint
{
	
	// Paint vendor selector panel.
	vSelector.pnlMainVendorSelectorTab.setPaintRoutine(function(g)
	{
	
		// Declare assistant variables.
		var a = this.getLocalBounds(5);
		var a2 = [5 + 4, 5 + 4, 304, 20];
		var a_mul = [];
		for (i in a)
		{
			a_mul.push(i * Settings.getZoomLevel());
		}
		var CSize = 5;
		var Shpath = Content.createPath();
		Shpath.addRoundedRectangle(a, CSize);
		var Shpath2 = Content.createPath();
		Shpath2.addRoundedRectangle(a2, CSize);
		
		// Apply blur.
		g.beginLayer(true);
		g.gaussianBlur(App.blurAm);
		g.applyMask(Shpath, a_mul, false);
		g.endLayer();
		
		// Draw 1st sh.
		g.beginLayer(false);
		g.drawDropShadowFromPath(Shpath, a, Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
		g.applyMask(Shpath, a, true);
		g.endLayer();
		
		
		// Draw 1st bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.5));
		g.fillRoundedRectangle(a, CSize);
		
		// Draw 2nd sh.
		g.beginLayer(false);
		g.drawDropShadowFromPath(Shpath2, a2, Colours.withAlpha(0x000000, 0.25), 2, [0, 0]);
		g.applyMask(Shpath2, a2, true);
		g.endLayer();
		
		// Draw 2st bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.2));
		g.fillRoundedRectangle(a2, CSize / 2);
		
		// Draw text.
		g.setFont("Rajdhani", 13 + Settings.getZoomLevel());
		g.setColour(Colours.withAlpha(0x000000, 0.8));
		g.drawText("Select a model", a2);
		
	});
	
}

namespace paintMainTabBG
{
	
	// Set paint funtion.
	mainTabControls.pnlTabPanelBG.setPaintRoutine(function(g)
	{
		
		// Declare assistant variables.
		var a = this.getLocalBounds(5);
		var CSize = 12;
		var a_mul = [];
		for (i in a)
		{
			a_mul.push(i * Settings.getZoomLevel());
		}
		var ShPath = Content.createPath();
		ShPath.addRoundedRectangle(a, CSize);
		
		// Draw blur.
		g.beginLayer(true);
		g.gaussianBlur(App.blurAm);
		g.applyMask(ShPath, a_mul, false);
		g.endLayer();
		
		// Draw shadows.
		g.drawDropShadowFromPath(ShPath, a, Colours.withAlpha(Colours.black, 0.25), 4, [0, 0]);
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
		g.fillRoundedRectangle(a, CSize);
	 
	});
	
}

// Draw main controls panel0.
namespace mainCPanel0
{
	
	playMainControls0.playMainPanel0.setPaintRoutine(function(g)
	{
		
		// Declare assistant variables.
		var a = this.getLocalBounds(5);
		var a2 = this.getLocalBounds(10);
		var CSize = 12;
		var a_mul = [];
		for (i in a)
		{
			
			a_mul.push(i * Settings.getZoomLevel());
			
		}
		var ShPath = Content.createPath();
		var ShPath2 = Content.createPath();
		ShPath.addRoundedRectangle(a, CSize);
		ShPath2.addRoundedRectangle(a2, CSize / 2);
		
		// Draw blur.
		g.beginLayer(true);
		g.gaussianBlur(App.blurAm);
		g.applyMask(ShPath, a_mul, false);
		g.endLayer();
		
		// Draw sh1.
		g.drawDropShadowFromPath(ShPath, a, Colours.withAlpha(0x000000, 0.25), 5, [0, 0]);
		 
	});
	
}

// Draw main controls panel.
namespace mainCPanel
{
	
	// Draw bg.
	playMainControls.playMainPanel.setPaintRoutine(function(g)
	{
		
		// Declare assistant variables.
		var a = this.getLocalBounds(5);
		var a2 = this.getLocalBounds(10);
		var CSize = 12;
		var a_mul = [];
		for (i in a)
		{
			
			a_mul.push(i * Settings.getZoomLevel());
			
		}
		var ShPath = Content.createPath();
		var ShPath2 = Content.createPath();
		ShPath.addRoundedRectangle(a, CSize);
		ShPath2.addRoundedRectangle(a2, CSize / 2);
		
		// Draw bg1.
		g.beginLayer(true);
		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
		g.fillRoundedRectangle(a, CSize);
		g.endLayer();
		
		// Draw sh2.
		g.beginLayer(false);
		g.drawDropShadowFromPath(ShPath2, a2, Colours.withAlpha(0x000000, 0.50), 2, [0, 0]);
		g.applyMask(ShPath2, a2, true);
		g.endLayer();
		
		// Draw bg2.
		g.setColour(Colours.withAlpha(0xCECECE, 0.10));
		g.fillRoundedRectangle(a2, CSize / 2);
				 
	});
	
}

// Draw second controls panel.
namespace secondCPanel
{
	
	// Declare paint routine.
	secondCtrls.pnlSecondCtrlsBg.setPaintRoutine(function(g)
	{
		
		// Decklare assistant variables.
		var a = this.getLocalBounds(5);
		var a_mul = [];
		for (i in a)
		{
			a_mul.push(i * Settings.getZoomLevel());
		}
		var CSize = 15;
		var shPath = Content.createPath();
		shPath.addRoundedRectangle(a, CSize);
		
		// Draw blur.
		g.beginLayer(true);
		g.gaussianBlur(App.blurAm);
		g.applyMask(shPath, a_mul, false);
		g.endLayer();
		
		// Draw shadow.
		g.drawDropShadowFromPath(shPath, a, Colours.withAlpha(Colours.black, 0.25), 2, [0, 0]);
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
		g.fillRoundedRectangle(a, CSize);
		
	});
	
}

// Draw pedal panel.
namespace pedalPanel
{
	
	// Draw bg.
	pedalControls.pnlPlayPedalControlsBG.setPaintRoutine(function(g)
	{
		
		// Draw bg.
		var a = this.getLocalBounds(5);
		var CSize = 12;
		var a_mul = [];
		for (i in a)
		{
			a_mul.push(i * Settings.getZoomLevel());
		}
		var ShPath = Content.createPath();
		ShPath.addRoundedRectangle(a, CSize);
		
		// Draw blur.
		g.beginLayer(true);
		g.gaussianBlur(App.blurAm);
		g.applyMask(ShPath, a_mul, false);
		g.endLayer();
		
		// Draw sh.
		g.drawDropShadowFromPath(ShPath, a, Colours.withAlpha(Colours.black, 0.20), 2, [0, 0]);
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0xCECECE, 0.20));
		g.fillRoundedRectangle(a, CSize);
		
	});
	
}

// Floating bottom preset panel draw.
namespace paintPPanel0
{
	
	// Set paint function on panel.
	flPPanel.pnlBPresets0.setPaintRoutine(function(g)
	{
		
		// Declare assistant variables.
		var CSize = 2;
		var a = this.getLocalBounds(0);
		var a_mul = [];
		for (i in a)
		{
			a_mul.push(i * Settings.getZoomLevel());
		}
		var mPath = Content.createPath();
		mPath.addRoundedRectangleCustomisable([a[2] / 2 - 88 / 2, a[0], 88, 6], [CSize, CSize], [1, 1, 0, 0]);
		mPath.startNewSubPath(0, 6);
		mPath.addRectangle([a[0], 6, a[2], a[3]]);
		
		// Draw blur.
		g.beginLayer(true);
		g.gaussianBlur(App.blurAm);
		g.applyMask(mPath, a_mul, false);
		g.endLayer();
		
		// Draw bg.
		g.setColour(Colours.withAlpha(0x000000, 0.20));
		g.fillPath(mPath, this.getLocalBounds(0));
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle([a[2] / 2 - 88 / 2 + 2, a[1] + 2, 84, 2], CSize / 2);	
		
		// Draw stroke.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRect([a[0], 6, a[2], 1]);
		
	});
}

// Floating bottom preset panel draw.
namespace paintPPanel
{
	
	// Set paint function on panel.
	flPPanel.pnlBPresets.setPaintRoutine(function(g)
	{
		
		// Declare assistant variables.
		var CSize = 2;
		var a = this.getLocalBounds(0);
		var a_mul = [];
		for (i in a)
		{
			a_mul.push(i * Settings.getZoomLevel());
		}
		var mPath = Content.createPath();
		mPath.addRoundedRectangleCustomisable([a[2] / 2 - 88 / 2, a[0], 88, 6], [CSize, CSize], [1, 1, 0, 0]);
		mPath.startNewSubPath(0, 6);
		mPath.addRectangle([a[0], 6, a[2], a[3]]);
		
	});
}
