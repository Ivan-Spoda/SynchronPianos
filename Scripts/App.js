namespace App
{
    
    // Notice: radio group 1 is used into settings switch tab, radio group 2 is used into vendor select tab.
    
   	// Encryption key: 92a7454e7b7d2a206d7b9878a91588f3048450e27c0d461d5f04ac45e75d5487.
   	
    
   	// Bg settings.
	var BGImgPath = ["{PROJECT_FOLDER}YCFX/YCFX_bg.png", "{PROJECT_FOLDER}BG/ConcertD_bg_v2.png"]; // "{PROJECT_FOLDER}BG/".
	var BGImgName = ["YCFX_bg", "ConcertD_bg_v2"]; // "YCFX_bg"."{PROJECT_FOLDER}BG/ConcertD_bg_v2.png"
	
	// Instrument type.
	const instrType = ["YCFX", "ConcertD", "FF", "BI"];
	
	const ConcertDSamples = ["ConcertDMic1.ch1", "ConcertDMic1.ch2", "ConcertDMic1.ch3",
	"ConcertDMic10.ch1", "ConcertDMic10.ch2", "ConcertDMic11.ch1", "ConcertDMic11.ch2",
	"ConcertDMic2.ch1", "ConcertDMic2.ch2", "ConcertDMic3.ch1", "ConcertDMic3.ch2", "ConcertDMic3.ch3",
	"ConcertDMic4.ch1", "ConcertDMic4.ch2", "ConcertDMic4.ch3", "ConcertDMic5.ch1", "ConcertDMic5.ch2",
	"ConcertDMic5.ch3", "ConcertDMic6.ch1", "ConcertDMic6.ch2", "ConcertDMic7.ch1", "ConcertDMic7.ch2",
	"ConcertDMic7.ch3", "ConcertDMic8.ch1", "ConcertDMic8.ch2", "ConcertDMic8.ch3", "ConcertDMic9.ch1", "ConcertDMic9.ch2"]
	
	// Declare const blur amount.
	const blurAm = 10;
	
	// Declare Mics sampler.
	const var MicSamples = [];
	for (i = 0; i < 11; i++)
	{
		MicSamples[i] = Synth.getChildSynth("Mic" + (i + 1));
		MicSamples[i].asSampler().clearSampleMap();
	}
	
	// Declare Releases sampler.
	//const var ReleaseSamples = Synth.getChildSynth("RT1");
	
	// Declare PedNoise sampler.
	const var PedalNoiseSamples = Synth.getChildSynth("PedalNoiseSamples");
	
	// Declare animation time control value.
	reg animationFadeTime = 100;
	
	inline function checkSamples()
	{
		
		// Declare find path.
		local samplesPath = FileSystem.getFolder(FileSystem.Samples);
		
		// Declare files var.
		local fFiles = [];
		
		// Resaults var.
		local findResaults = [];
		
		fFiles = FileSystem.findFiles(samplesPath, "*", false);
		
		for (f in fFiles)
		{
			findResaults.push(f.toString(f.Filename));
		}
		
		findResaults.every(function(arr)
		{
			
			for (i = 0; i < instrType.length; i++)
			{
	
				if (arr.contains(instrType[i]))
				{
					vSelector.btnVendor[i].set("enabled", true);
				}
				else
				{
					vSelector.btnVendor[i].set("enabled", false);
				}
				
			}
			
		});
		
	};
	
	inline function loadInstr(Index)
	{
		
		for (m = 0; m < MicSamples.length; m++)
		{
	
			MicSamples[m].asSampler().clearSampleMap();
			MicSamples[m].setAttribute(MicSamples[0].Purged, 1);
			//MicSamples[m].asSampler().loadSampleMap(instrType[Index] + "Mic" + (m + 1));
			
		}
		
	}
	
}