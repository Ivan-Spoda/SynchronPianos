namespace App
{
    
   	// Bg settings.
	var BGImgPath = ["{PROJECT_FOLDER}BG/YCFX_bg.png", "{PROJECT_FOLDER}BG/ConcertD_bg_v2.png"]; // "{PROJECT_FOLDER}BG/".
	var BGImgName = ["YCFX_bg", "ConcertD_bg_v2"]; // "YCFX_bg"."{PROJECT_FOLDER}BG/ConcertD_bg_v2.png"
	
	// Declare const blur amount.
	const blurAm = 10;
	
	// Declare Mics sampler.
	const var MicSamples = [];
	for (i = 0; i < 13; i++)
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
    
}