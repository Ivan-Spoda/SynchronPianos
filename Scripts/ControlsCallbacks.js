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
    
}
