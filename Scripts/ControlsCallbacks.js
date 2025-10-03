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

}
