namespace ControlsCallbacks
{
    
    // Set close button callback.
    inline function onbtnMissingSamplesCloseControl(component, value)
    {
	
    	if (value)
    	{
    		Controls.pnlMissingSamples.set("visible", false);
    		Controls.MainUI.set("enabled", true);
    	}
    	
    };
    Content.getComponent("btnMissingSamplesClose").setControlCallback(onbtnMissingSamplesCloseControl);
    
    // Send report callback.
    inline function onbtnSendReportControl(component, value)
    {	
    
    	if (value)
    	{
    		Engine.openWebsite("https://t.me/MiDi_CC64");
    	}
    	
    };
    Content.getComponent("btnSendReport").setControlCallback(onbtnSendReportControl);
    
    // Close about window.
    inline function onbtnAboutCloseControl(component, value)
    {
    	
    	if (value)
    	{
    		Controls.pnlAbout.fadeComponent(false, App.animationFadeTime);
    		Controls.MainUI.set("enabled", true);
    	}
    	
    };
    Content.getComponent("btnAboutClose").setControlCallback(onbtnAboutCloseControl);
    
    // Open/close select vendors panel.
    inline function onbtnShowVendorsControl(component, value)
    {
	
		// Set value for component.
		component.setValue(1);
		
    	if (value)
    	{
    		vSelector.pnlMainVendorSelectorTab.fadeComponent(true, App.animationFadeTime);
    		Controls.MainUI.set("enabled", false);
    		for (Index = 0; Index < App.instrType.length; Index++)
    		{
    			App.checkSamples();
    		}
    	}
    	
    };
    Content.getComponent("btnShowVendors").setControlCallback(onbtnShowVendorsControl);
    
    // Close select vendors panel.
    inline function onbtnVendorSCloseControl(component, value)
    {
	
    	if (value)
    	{
    		selectVendorMenu.btnShowVendors.setValue(0);
    		vSelector.pnlMainVendorSelectorTab.fadeComponent(false, App.animationFadeTime);
    		Controls.MainUI.set("enabled", true);  		
    	}
    	
    };
    Content.getComponent("btnVendorSClose").setControlCallback(onbtnVendorSCloseControl);
    
	// Select vendor.
	inline function onbtnVendorControl(component, value)
	{
	
		if (value)
		{
	
			// Declare index component.
			local Index = vSelector.btnVendor.indexOf(component);
			//Console.print(Index); // Attack this with instrType.
			App.loadInstr(Index);
			
		}
		
	};
	
	// Apply Callback
	for (i = 0; i < vSelector.btnVendor.length; i++)
	{
		Content.getComponent("btnVendor" + i).setControlCallback(onbtnVendorControl);
	}
	
	// Set zoom levels from popup.
	inline function oncmbResizeControl(component, value)
	{
	
		// Set UI scaling.
		switch (resizeControl.cmbResize.getValue())
		{
		case 1:
			Settings.setZoomLevel(0.75);
			break;
		case 2:
			Settings.setZoomLevel(0.80);
			break;
		case 3:
			Settings.setZoomLevel(1.00);
			break;
		case 4:
			Settings.setZoomLevel(1.25);
			break;
		case 5:
			Settings.setZoomLevel(1.50);
			break;
		case 6:
			Settings.setZoomLevel(1.75);
			break;
		case 7:
			Settings.setZoomLevel(1.80);
			break;
		case 8:
			Settings.setZoomLevel(1.50);
			resizeControl.cmbResize.setValue(5);
		break;
		}
		
		Controls.pnlMissingSamples.repaint();
		
		Controls.pnlAbout.repaint();
		
		Controls.pnlTopHandler.repaint();
		
		pnlMainSettingsPanel.repaint();
		
	};
	Content.getComponent("cmbResize").setControlCallback(oncmbResizeControl);
	
	// Set text for PlayTab: Main controls.
	inline function onknbMainCtrls(component, value)
	{
	
		// Declare assistant var.
		local idx = mainCtrls.knbMainCtrl.indexOf(component);
		
		// Set for each.
		if (idx == 0)
		{
	
			if (Math.fmod(value, 1) == 0.0)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", parseInt(value));
			}
			else
			{
				mainCtrls.lblNameValueLbls[idx].set("text", Engine.doubleToString(value, 1));
			}
			
			if (value > -0.01)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", "MAX");
			}
			else if (value < -99.9)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", "-Inf");				
			}
			
			App.ReverbSettings.setAttribute(0, value);
			
		}
		
		if (idx == 1)
		{
	
			if (Math.fmod(value, 1) == 0.0)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", parseInt(value));
			}
			else
			{
				mainCtrls.lblNameValueLbls[idx].set("text", Engine.doubleToString(value, 1));
			}
			
			if (value > -0.01)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", "MAX");				
			}
			else if (value < -99.9)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", "-Inf");				
			}
			
			thVolKnb.knbThVol.setValue(value);
			
			App.Master.setAttribute(0, Engine.getGainFactorForDecibels(value));
			
		}
		
		if (idx == 2)
		{
			
			if (Math.fmod(value, 1) == 0.0)
			{
				mainCtrls.lblNameValueLbls[idx].set("text", parseInt(value));
			}
			else
			{
				mainCtrls.lblNameValueLbls[idx].set("text", Engine.doubleToString(value, 1));
			}
			
			for (i in App.Dynamic)
			{
				i.setIntensity(Math.to0To1(value, {"min": 50, "max": 150}));
			}
			
		}

	};
	
	// Apply callback.
	for (i in mainCtrls.knbMainCtrl)
	{
		i.setControlCallback(onknbMainCtrls);
	}
	
	// THVolKnob.
	inline function onknbThVolControl(component, value)
	{
		
		// Set value.
		mainCtrls.knbMainCtrl[1].setValue(value);
		
		if (Math.fmod(value, 1) == 0.0)
		{
			mainCtrls.lblNameValueLbls[1].set("text", parseInt(value));
		}
		else
		{
			mainCtrls.lblNameValueLbls[1].set("text", Engine.doubleToString(value, 1));
		}
		
		if (value > -0.01)
		{
			mainCtrls.lblNameValueLbls[1].set("text", "MAX");			
		}
		else if (value < -99.9)
		{
			mainCtrls.lblNameValueLbls[1].set("text", "-Inf");
		}
		
		// Call function.
		App.Master.setAttribute(0, Engine.getGainFactorForDecibels(value));
		
	};
	Content.getComponent("knbThVol").setControlCallback(onknbThVolControl);

	

}
