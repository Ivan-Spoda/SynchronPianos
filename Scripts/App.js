namespace App
{
	
	/*

    // Notice: Radio group 1 is used into settings switch tab,
    Radio group 2 is used into vendor select tab,
    Radio group 3 used into tab switch.
    Radio group 4 used into bottom preset floating tab.
    
    */
    
   	// Encryption key: 92a7454e7b7d2a206d7b9878a91588f3048450e27c0d461d5f04ac45e75d5487.
   	
   	// Declare all components var.
	const AllComponents = Content.getAllComponents("");
   	
   	// Declare master.
   	const Master = Synth.getChildSynth("Master");
   	
   	// Cutoff voices amount.
   	Settings.setVoiceMultiplier(2);
    
   	// Bg settings.
	var BGImgPath = ["{PROJECT_FOLDER}YCFX/YCFX_bg.png", "{PROJECT_FOLDER}ConcertD/ConcertD_bg.png", "{PROJECT_FOLDER}None.png"]; // "{PROJECT_FOLDER}BG/".
	var BGImgName = ["YCFX_bg", "ConcertD_bg", "None"]; // Set bg into paint section.
	reg setImgIndex = 2;
	
	// Instrument type.
	const instrType = ["YCFX", "ConcertD", "FF", "BI"];
	
	// Fourth pedal available control.
	const FP = [0, 0, 1, 0];
	
	// Declare const blur amount.
	const blurAm = 10;
	
	// Declare reverb settings.
	const var ReverbSettings = Synth.getEffect("ReverbSettings");
	
	// Mics amount.
	const micAm = [10, 11, 11, 11];
	
	// Dynamic mod.
	const var Dynamic = [];
	for (i = 0; i < 1; i++)
	{
		Dynamic.push(Synth.getModulator("micVmod" + (i + 1)));
	}
	
	// Half Pedal.
	const HPRelMod = Synth.getTableProcessor("HPRelMod");
	HPRelMod.setTablePoint(0, 0, 0, 0.20, 0.50); // tIDX, pIDX, X, Y, C.
	HPRelMod.setTablePoint(0, 1, 0.475, 0.20, 0.50); // tIDX, pIDX, X, Y, C.
	HPRelMod.setTablePoint(0, 2, 0.875, 0.20, 0.50); // tIDX, pIDX, X, Y, C.
	HPRelMod.setTablePoint(0, 3, 1, 0.20, 0.50); // tIDX, pIDX, X, Y, C.
	
	// Smooth Attack.
	const SAAttMod = Synth.getTableProcessor("SAAttMod");
	SAAttMod.setTablePoint(0, 0, 0, 0, 0.50); // tIDX, pIDX, X, Y, C.

	// Declare Mics sampler.
	const var MicSamples = [];
	for (i = 0; i < 1; i++)
	{
		MicSamples.push(Synth.getChildSynth("Mic" + (i + 1)));
		MicSamples[i].asSampler().clearSampleMap();
	}
	
	// Declare Releases sampler.
	//const var RTSamples = Synth.getChildSynth("RT1");
	
	// Declare animation time control value.
	reg animationFadeTime = 100;
	
	// Check samples function.
	inline function checkSamples()
	{
		
		// Declare find path.
		local samplesPath = FileSystem.getFolder(FileSystem.Samples);
		
		// Declare files var.
		local fFiles = [];
		
		// Resaults var.
		local findResaults = [];
		
		// Find files.
		fFiles = FileSystem.findFiles(samplesPath, "*.ch*", false);
		
		// Push files.
		for (f in fFiles)
		{
			findResaults.push(f.toString(f.Filename));
			findResaults.sortNatural();
		}
		
		// Compare files with vendor.
		for (i = 0; i < instrType.length; i++)
		{
		
			if (trace(findResaults).contains(instrType[i]))
			{
				vSelector.btnVendor[i].set("enabled", true);
			}
			else
			{
				vSelector.btnVendor[i].set("enabled", false);
			}
				
		}
		
	};
	
	inline function loadInstr(Index)
	{
	
		// Set vallpapers. 2 - Index.
		Controls.MainBG.unloadAllImages();
		Controls.MainBG.loadImage(BGImgPath[Index], BGImgName[Index]);
		setImgIndex = Index;
		Controls.MainBG.repaint();
		
		// On/off fourth pedal.
		pedalControls.btnPlayPedalControls[0].set("enabled", FP[Index]);
		
		// Load. Mic1 load for first time. ()
		for (i = 0; i < MicSamples.length; i++)
		{
	
			MicSamples[i].asSampler().clearSampleMap();
			MicSamples[0].asSampler().loadSampleMap(instrType[Index] + "Mic1");
			MicSamples[i].setAttribute(MicSamples[i].Purged, 0.00);
			
		}
		
	};
	
}