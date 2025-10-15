namespace App
{
	
	/*

    // Notice: Radio group 1 is used into settings switch tab,
    Radio group 2 is used into vendor select tab,
    Radio group 3 used into tab switch.
    
    */
    
   	// Encryption key: 92a7454e7b7d2a206d7b9878a91588f3048450e27c0d461d5f04ac45e75d5487.
   	
   	// Declare master.
   	const var Master = Synth.getChildSynth("Master");
    
   	// Bg settings.
	var BGImgPath = ["{PROJECT_FOLDER}YCFX/YCFX_bg.png", "{PROJECT_FOLDER}ConcertD/ConcertD_bg.png", "{PROJECT_FOLDER}None.png"]; // "{PROJECT_FOLDER}BG/".
	var BGImgName = ["YCFX_bg", "ConcertD_bg", "None"]; // Set bg into paint section.
	reg setImgIndex = 2;
	
	// Instrument type.
	const instrType = ["YCFX", "ConcertD", "FF", "BI"];
	
	// Declare mic count.
	const micCount = [10, 11, 11, 11];
	
	const instrSamples = {
		"YCFX" : [],
		"ConcertD" : ["ConcertDMic1.ch1", "ConcertDMic1.ch2", "ConcertDMic1.ch3", "ConcertDMic2.ch1",
		"ConcertDMic2.ch2", "ConcertDMic3.ch1", "ConcertDMic3.ch2", "ConcertDMic3.ch3", "ConcertDMic4.ch1",
		"ConcertDMic4.ch2", "ConcertDMic4.ch3", "ConcertDMic5.ch1", "ConcertDMic5.ch2", "ConcertDMic5.ch3",
		"ConcertDMic6.ch1", "ConcertDMic6.ch2", "ConcertDMic7.ch1", "ConcertDMic7.ch2", "ConcertDMic7.ch3",
		"ConcertDMic8.ch1", "ConcertDMic8.ch2", "ConcertDMic8.ch3", "ConcertDMic9.ch1", "ConcertDMic9.ch2",
		"ConcertDMic10.ch1", "ConcertDMic10.ch2", "ConcertDMic11.ch1", "ConcertDMic11.ch2"],
		"FF" : [],
		"BI" : []};
	
	//const ConcertDSamples = 
	
	// Declare const blur amount.
	const blurAm = 10;
	
	// Declare reverb settings.
	const var ReverbSettings = Synth.getEffect("ReverbSettings");
	
	// Dynamic mod.
	const var Dynamic = [];
	for (i = 0; i < 11; i++)
	{
		Dynamic.push(Synth.getModulator("GlobalMicVS" + (i + 1)));
	}
	
	// Declare Mics sampler.
	const var MicSamples = [];
	for (i = 0; i < 11; i++)
	{
		MicSamples[i] = Synth.getChildSynth("Mic" + (i + 1));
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
		Controls.MainBG.loadImage(BGImgPath[0], BGImgName[0]);
		setImgIndex = 0;
		Controls.MainBG.repaint();
		
		// Load. Mic1 load for first time. ()
		for (i = 0; i < MicSamples.length; i++)
		{
	
			MicSamples[i].asSampler().clearSampleMap();
			MicSamples[0].asSampler().loadSampleMap(instrType[Index] + "Mic1");
			MicSamples[i].setAttribute(MicSamples[i].Purged, 0.00);
			
		}
		
	}
	
}