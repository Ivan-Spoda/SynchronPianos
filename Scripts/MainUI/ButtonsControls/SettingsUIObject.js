// Init settings
function validateSettings()
{
	if (SettingsState == 0)
	{
		// Write default settings.
		defaultSettingsExporter();
		
		// And load settings. 
		settingsLoader();
	}
	else
	{	
		// Just only load settings.
		settingsLoader();
	}
}

function defaultSettingsExporter()
{
	if (SettingsState == 0)
	{
		PluginSettings = {
			"MiddleCdefaultValue": knbSettingsInterfaceMiddleC.get("defaultValue"),
			"SoftPedalCCdefaultValue": knbSettingsInterfaceSoftPedalCC.get("defaultValue"), 
			"SostenutoPedalCCdefaultValue": knbSettingsInterfaceSostenutoPedalCC.get("defaultValue"), 
			"SustainPedalCCdefaultValue": knbSettingsInterfaceSustainPedalCC.get("defaultValue"), 
			"ActivateSustainPedaldefaultValue": btnSettingsInterfaceSustainPedalActivate.get("defaultValue"),
			"UseOpenGLdefaultValue": btnSettingsInterfaceUseOpenGLRenderer.get("defaultValue"),
			"DynammicUIScalingdefaultValue": btnSettingsInterfaceDynamicUIScaling.get("defaultValue"),
			"PreloadSizedefaultValue": knbSettingsEngineDefaultPreloadSize.get("defaultValue"),
			"BufferSizedefaultValue": knbSettingsEngineBufferSize.get("defaultValue"),
			"DeleteDupVoicesRTdefaultValue": btnSettingsEngineDeleteDuplicateVoicesRel.get("defaultValue"),
			"DeleteDupVoicesMicdefaultValue": btnSettingsEngineDeleteDuplicateVoicesMic.get("defaultValue"),
			"UnloadSamplesWithMixerChannelsdefaultValue": btnSettingsEngineUnloadSamplesWidthMixerChannels.get("defaultValue"),
			"SetDriveTypedefaultValue": knbSettingsEngineSetDriveType.get("defaultValue")};
		
		// Dump settings.
		Engine.dumpAsJSON(PluginSettings, SettingsPath);
	}
}

// Export user settings.
function userSettingsExporter()
{	
	
	if (SettingsState == 1)
	{
		
		// Set values.
		PluginSettings = {
			"MiddleCdefaultValue": knbSettingsInterfaceMiddleC.getValue(),
			"SoftPedalCCdefaultValue": knbSettingsInterfaceSoftPedalCC.getValue(), 
			"SostenutoPedalCCdefaultValue": knbSettingsInterfaceSostenutoPedalCC.getValue(), 
			"SustainPedalCCdefaultValue": knbSettingsInterfaceSustainPedalCC.getValue(), 
			"ActivateSustainPedaldefaultValue": btnSettingsInterfaceSustainPedalActivate.getValue(),
			"UseOpenGLdefaultValue": btnSettingsInterfaceUseOpenGLRenderer.getValue(),
			"DynammicUIScalingdefaultValue": btnSettingsInterfaceDynamicUIScaling.getValue(),
			"PreloadSizedefaultValue": knbSettingsEngineDefaultPreloadSize.getValue(),
			"BufferSizedefaultValue": knbSettingsEngineBufferSize.getValue(),
			"DeleteDupVoicesRTdefaultValue": btnSettingsEngineDeleteDuplicateVoicesRel.getValue(),
			"DeleteDupVoicesMicdefaultValue": btnSettingsEngineDeleteDuplicateVoicesMic.getValue(),
			"UnloadSamplesWithMixerChannelsdefaultValue": btnSettingsEngineUnloadSamplesWidthMixerChannels.getValue(),
			"SetDriveTypedefaultValue": knbSettingsEngineSetDriveType.getValue()};
			
		// Dump settings.
		Engine.dumpAsJSON(PluginSettings, SettingsPath);
			
	}
}

// Declare main panel WH variables.
reg mainSettingsPanelWidth = 220 + 10;
reg mainSettingsPanelHeight = 239 + 10; 
const var slideIconPath = Content.createPath(); // Icon from Phosphor. Icon name: arrows-vertical. Settings: 32px, Regular.
slideIconPath.loadFromData([110,109,232,107,58,68,199,47,228,67,108,232,107,58,68,199,47,228,67,108,66,145,58,68,58,126,228,67,108,155,180,58,68,79,208,228,67,108,218,213,58,68,210,37,229,67,108,236,244,58,68,141,126,229,67,108,189,17,59,68,71,218,229,67,108,58,44,59,68,197,56,
	230,67,108,81,68,59,68,202,153,230,67,108,244,89,59,68,24,253,230,67,108,21,109,59,68,112,98,231,67,108,168,125,59,68,146,201,231,67,108,161,139,59,68,58,50,232,67,108,248,150,59,68,40,156,232,67,108,166,159,59,68,21,7,233,67,108,166,165,59,68,189,114,
	233,67,108,242,168,59,68,221,222,233,67,108,138,169,59,68,47,75,234,67,108,109,167,59,68,110,183,234,67,108,156,162,59,68,84,35,235,67,108,26,155,59,68,155,142,235,67,108,237,144,59,68,1,249,235,67,108,26,132,59,68,63,98,236,67,108,170,116,59,68,20,202,
	236,67,108,166,98,59,68,61,48,237,67,108,26,78,59,68,121,148,237,67,108,20,55,59,68,134,246,237,67,108,163,29,59,68,39,86,238,67,108,214,1,59,68,30,179,238,67,108,190,227,58,68,48,13,239,67,108,112,195,58,68,35,100,239,67,108,0,161,58,68,192,183,239,
	67,108,132,124,58,68,208,7,240,67,108,232,107,58,68,187,41,240,67,108,232,107,58,68,187,41,240,67,108,104,126,41,68,94,2,9,68,108,104,126,41,68,94,2,9,68,108,46,87,41,68,184,39,9,68,108,36,46,41,68,16,75,9,68,108,98,3,41,68,80,108,9,68,108,5,215,40,68,
	98,139,9,68,108,40,169,40,68,50,168,9,68,108,233,121,40,68,175,194,9,68,108,102,73,40,68,198,218,9,68,108,192,23,40,68,106,240,9,68,108,19,229,39,68,138,3,10,68,108,130,177,39,68,29,20,10,68,108,46,125,39,68,22,34,10,68,108,56,72,39,68,110,45,10,68,108,
	193,18,39,68,28,54,10,68,108,237,220,38,68,27,60,10,68,108,221,166,38,68,104,63,10,68,108,180,112,38,68,0,64,10,68,108,148,58,38,68,226,61,10,68,108,162,4,38,68,18,57,10,68,108,254,206,37,68,144,49,10,68,108,204,153,37,68,98,39,10,68,108,44,101,37,68,
	143,26,10,68,108,66,49,37,68,31,11,10,68,108,45,254,36,68,27,249,9,68,108,16,204,36,68,144,228,9,68,108,8,155,36,68,138,205,9,68,108,56,107,36,68,24,180,9,68,108,188,60,36,68,75,152,9,68,108,180,15,36,68,51,122,9,68,108,58,228,35,68,230,89,9,68,108,108,
	186,35,68,118,55,9,68,108,100,146,35,68,250,18,9,68,108,110,129,35,68,94,2,9,68,108,110,129,35,68,94,2,9,68,108,238,147,18,68,187,41,240,67,108,238,147,18,68,187,41,240,67,108,148,110,18,68,50,219,239,67,108,61,75,18,68,8,137,239,67,108,254,41,18,68,
	111,51,239,67,108,238,10,18,68,159,218,238,67,108,32,238,17,68,207,126,238,67,108,166,211,17,68,61,32,238,67,108,146,187,17,68,34,191,237,67,108,243,165,17,68,192,91,237,67,108,215,146,17,68,83,246,236,67,108,73,130,17,68,30,143,236,67,108,85,116,17,
	68,98,38,236,67,108,4,105,17,68,99,188,235,67,108,92,96,17,68,100,81,235,67,108,100,90,17,68,170,229,234,67,108,30,87,17,68,122,121,234,67,108,142,86,17,68,24,13,234,67,108,179,88,17,68,202,160,233,67,108,141,93,17,68,215,52,233,67,108,23,101,17,68,130,
	201,232,67,108,78,111,17,68,16,95,232,67,108,42,124,17,68,198,245,231,67,108,164,139,17,68,230,141,231,67,108,178,157,17,68,180,39,231,67,108,71,178,17,68,112,195,230,67,108,88,201,17,68,91,97,230,67,108,212,226,17,68,180,1,230,67,108,172,254,17,68,183,
	164,229,67,108,206,28,18,68,162,74,229,67,108,39,61,18,68,171,243,228,67,108,162,95,18,68,12,160,228,67,108,41,132,18,68,251,79,228,67,108,164,170,18,68,169,3,228,67,108,251,210,18,68,73,187,227,67,108,20,253,18,68,8,119,227,67,108,213,40,19,68,19,55,
	227,67,108,32,86,19,68,145,251,226,67,108,218,132,19,68,169,196,226,67,108,229,180,19,68,128,146,226,67,108,32,230,19,68,50,101,226,67,108,110,24,20,68,224,60,226,67,108,174,75,20,68,162,25,226,67,108,190,127,20,68,142,251,225,67,108,126,180,20,68,184,
	226,225,67,108,205,233,20,68,48,207,225,67,108,135,31,21,68,2,193,225,67,108,139,85,21,68,56,184,225,67,108,182,139,21,68,215,180,225,67,108,229,193,21,68,225,182,225,67,108,246,247,21,68,85,190,225,67,108,198,45,22,68,46,203,225,67,108,50,99,22,68,100,
	221,225,67,108,25,152,22,68,235,244,225,67,108,88,204,22,68,181,17,226,67,108,206,255,22,68,173,51,226,67,108,91,50,23,68,192,90,226,67,108,221,99,23,68,213,134,226,67,108,54,148,23,68,205,183,226,67,108,70,195,23,68,140,237,226,67,108,239,240,23,68,
	237,39,227,67,108,20,29,24,68,204,102,227,67,108,152,71,24,68,1,170,227,67,108,97,112,24,68,97,241,227,67,108,232,144,24,68,199,47,228,67,108,232,144,24,68,199,47,228,67,108,139,68,34,68,195,153,247,67,108,139,68,34,68,122,204,8,67,108,232,144,24,68,
	113,160,47,67,108,232,144,24,68,113,160,47,67,108,164,105,24,68,217,53,48,67,108,142,64,24,68,54,195,48,67,108,194,21,24,68,48,72,49,67,108,90,233,23,68,112,196,49,67,108,114,187,23,68,169,55,50,67,108,41,140,23,68,143,161,50,67,108,156,91,23,68,223,
	1,51,67,108,234,41,23,68,92,88,51,67,108,52,247,22,68,206,164,51,67,108,154,195,22,68,3,231,51,67,108,60,143,22,68,211,30,52,67,108,60,90,22,68,25,76,52,67,108,189,36,22,68,184,110,52,67,108,224,238,21,68,154,134,52,67,108,200,184,21,68,176,147,52,67,
	108,151,130,21,68,241,149,52,67,108,113,76,21,68,92,141,52,67,108,119,22,21,68,246,121,52,67,108,204,224,20,68,205,91,52,67,108,148,171,20,68,241,50,52,67,108,238,118,20,68,128,255,51,67,108,255,66,20,68,153,193,51,67,108,230,15,20,68,99,121,51,67,108,
	196,221,19,68,14,39,51,67,108,185,172,19,68,204,202,50,67,108,230,124,19,68,219,100,50,67,108,104,78,19,68,123,245,49,67,108,92,33,19,68,243,124,49,67,108,225,245,18,68,144,251,48,67,108,18,204,18,68,165,113,48,67,108,9,164,18,68,139,223,47,67,108,224,
	125,18,68,158,69,47,67,108,176,89,18,68,66,164,46,67,108,144,55,18,68,221,251,45,67,108,148,23,18,68,219,76,45,67,108,212,249,17,68,173,151,44,67,108,96,222,17,68,198,220,43,67,108,75,197,17,68,158,28,43,67,108,164,174,17,68,175,87,42,67,108,123,154,
	17,68,120,142,41,67,108,220,136,17,68,122,193,40,67,108,210,121,17,68,55,241,39,67,108,103,109,17,68,54,30,39,67,108,163,99,17,68,252,72,38,67,108,140,92,17,68,19,114,37,67,108,38,88,17,68,4,154,36,67,108,118,86,17,68,88,193,35,67,108,122,87,17,68,156,
	232,34,67,108,52,91,17,68,90,16,34,67,108,161,97,17,68,26,57,33,67,108,188,106,17,68,106,99,32,67,108,127,118,17,68,206,143,31,67,108,228,132,17,68,210,190,30,67,108,224,149,17,68,247,240,29,67,108,106,169,17,68,196,38,29,67,108,116,191,17,68,186,96,
	28,67,108,240,215,17,68,88,159,27,67,108,207,242,17,68,24,227,26,67,108,0,16,18,68,116,44,26,67,108,111,47,18,68,224,123,25,67,108,10,81,18,68,206,209,24,67,108,185,116,18,68,170,46,24,67,108,238,147,18,68,138,172,23,67,108,238,147,18,68,138,172,23,67,
	108,110,129,35,68,18,237,167,66,108,110,129,35,68,18,237,167,66,108,168,168,35,68,66,194,166,66,108,178,209,35,68,128,167,165,66,108,116,252,35,68,130,157,164,66,108,209,40,36,68,241,164,163,66,108,174,86,36,68,110,190,162,66,108,236,133,36,68,137,234,
	161,66,108,111,182,36,68,205,41,161,66,108,22,232,36,68,180,124,160,66,108,194,26,37,68,172,227,159,66,108,84,78,37,68,24,95,159,66,108,168,130,37,68,77,239,158,66,108,158,183,37,68,146,148,158,66,108,21,237,37,68,32,79,158,66,108,234,34,38,68,38,31,
	158,66,108,250,88,38,68,193,4,158,66,108,34,143,38,68,2,0,158,66,108,66,197,38,68,236,16,158,66,108,52,251,38,68,116,55,158,66,108,216,48,39,68,130,115,158,66,108,10,102,39,68,239,196,158,66,108,170,154,39,68,136,43,159,66,108,149,206,39,68,10,167,159,
	66,108,169,1,40,68,38,55,160,66,108,198,51,40,68,130,219,160,66,108,206,100,40,68,177,147,161,66,108,158,148,40,68,64,95,162,66,108,26,195,40,68,173,61,163,66,108,34,240,40,68,104,46,164,66,108,156,27,41,68,215,48,165,66,108,106,69,41,68,86,68,166,66,
	108,115,109,41,68,52,104,167,66,108,104,126,41,68,18,237,167,66,108,104,126,41,68,18,237,167,66,108,232,107,58,68,138,172,23,67,108,232,107,58,68,138,172,23,67,108,66,145,58,68,154,73,24,67,108,153,180,58,68,241,237,24,67,108,216,213,58,68,35,153,25,
	67,108,232,244,58,68,196,74,26,67,108,182,17,59,68,98,2,27,67,108,48,44,59,68,135,191,27,67,108,68,68,59,68,186,129,28,67,108,226,89,59,68,128,72,29,67,108,0,109,59,68,89,19,30,67,108,140,125,59,68,194,225,30,67,108,129,139,59,68,58,179,31,67,108,210,
	150,59,68,56,135,32,67,108,122,159,59,68,54,93,33,67,108,114,165,59,68,170,52,34,67,108,184,168,59,68,10,13,35,67,108,72,169,59,68,205,229,35,67,108,34,167,59,68,103,190,36,67,108,74,162,59,68,78,150,37,67,108,190,154,59,68,248,108,38,67,108,136,144,
	59,68,220,65,39,67,108,172,131,59,68,112,20,40,67,108,50,116,59,68,47,228,40,67,108,36,98,59,68,148,176,41,67,108,144,77,59,68,26,121,42,67,108,126,54,59,68,68,61,43,67,108,2,29,59,68,147,252,43,67,108,42,1,59,68,140,182,44,67,108,8,227,58,68,184,106,
	45,67,108,176,194,58,68,165,24,46,67,108,53,160,58,68,226,191,46,67,108,174,123,58,68,6,96,47,67,108,51,85,58,68,169,248,47,67,108,220,44,58,68,105,137,48,67,108,195,2,58,68,235,17,49,67,108,2,215,57,68,215,145,49,67,108,183,169,57,68,218,8,50,67,108,
	253,122,57,68,169,118,50,67,108,243,74,57,68,254,218,50,67,108,184,25,57,68,152,53,51,67,108,106,231,56,68,61,134,51,67,108,42,180,56,68,186,204,51,67,108,26,128,56,68,226,8,52,67,108,90,75,56,68,142,58,52,67,108,11,22,56,68,158,97,52,67,108,82,224,55,
	68,250,125,52,67,108,78,170,55,68,143,143,52,67,108,34,116,55,68,82,150,52,67,108,244,61,55,68,62,146,52,67,108,227,7,55,68,87,131,52,67,108,19,210,54,68,166,105,52,67,108,167,156,54,68,59,69,52,67,108,192,103,54,68,45,22,52,67,108,129,51,54,68,155,220,
	51,67,108,11,0,54,68,170,152,51,67,108,126,205,53,68,132,74,51,67,108,252,155,53,68,93,242,50,67,108,164,107,53,68,107,144,50,67,108,147,60,53,68,239,36,50,67,108,234,14,53,68,45,176,49,67,108,197,226,52,68,111,50,49,67,108,64,184,52,68,6,172,48,67,108,
	120,143,52,68,72,29,48,67,108,238,110,52,68,113,160,47,67,108,238,110,52,68,113,160,47,67,108,75,187,42,68,122,204,8,67,108,75,187,42,68,195,153,247,67,108,238,110,52,68,199,47,228,67,108,238,110,52,68,199,47,228,67,108,40,150,52,68,19,229,227,67,108,50,191,52,68,98,158,227,67,108,244,233,52,68,227,91,227,67,108,81,22,53,68,190,29,227,67,108,46,68,53,68,30,228,226,67,108,109,115,53,68,36,175,226,67,108,240,163,53,68,245,126,226,67,108,151,213,53,68,175,83,226,67,108,67,8,54,68,110,45,226,67,108,212,59,54,68,73,12,226,67,108,40,112,54,68,85,240,225,67,108,30,165,54,68,167,217,225,67,108,149,218,54,68,75,200,225,67,108,106,16,55,68,76,188,225,67,108,122,70,55,68,179,181,225,67,108,162,124,55,68,131,180,225,67,108,194,178,55,68,189,184,225,67,108,180,232,55,68,96,194,225,67,108,88,30,56,68,99,209,225,67,108,139,83,56,68,190,229,225,67,108,43,136,56,68,101,255,225,67,108,21,188,56,68,69,30,226,67,108,42,239,56,68,76,66,226,67,108,71,33,57,68,99,107,226,67,108,78,82,57,68,111,153,226,67,108,30,130,57,68,83,204,226,67,108,154,176,57,68,237,3,227,67,108,162,221,57,68,28,64,227,67,108,28,9,58,68,184,128,227,67,108,234,50,58,68,152,197,227,67,108,244,90,58,68,143,14,228,67,108,232,107,58,68,199,47,228,67,108,232,107,58,68,199,47,228,67,99,101,
	0,0]);
	
const var checkIconPath = Content.createPath(); // Icon from Phosphor. Icon name: check. Settings: 32px, Regular.
checkIconPath.loadFromData([110,109,246,197,68,68,250,168,115,67,108,73,24,29,68,216,47,201,67,108,73,24,29,68,216,47,201,67,108,77,1,29,68,159,91,201,67,108,64,233,28,68,12,133,201,67,108,50,208,28,68,3,172,201,67,108,50,182,28,68,110,208,201,67,108,82,155,28,68,50,242,201,67,
	108,162,127,28,68,62,17,202,67,108,53,99,28,68,122,45,202,67,108,28,70,28,68,214,70,202,67,108,107,40,28,68,64,93,202,67,108,51,10,28,68,172,112,202,67,108,137,235,27,68,14,129,202,67,108,128,204,27,68,88,142,202,67,108,44,173,27,68,132,152,202,67,108,
	160,141,27,68,140,159,202,67,108,242,109,27,68,106,163,202,67,108,53,78,27,68,28,164,202,67,108,126,46,27,68,162,161,202,67,108,225,14,27,68,252,155,202,67,108,114,239,26,68,48,147,202,67,108,70,208,26,68,66,135,202,67,108,111,177,26,68,58,120,202,67,
	108,3,147,26,68,34,102,202,67,108,20,117,26,68,6,81,202,67,108,182,87,26,68,242,56,202,67,108,252,58,26,68,246,29,202,67,108,247,30,26,68,36,0,202,67,108,186,3,26,68,142,223,201,67,108,86,233,25,68,74,188,201,67,108,220,207,25,68,110,150,201,67,108,92,
	183,25,68,18,110,201,67,108,231,159,25,68,80,67,201,67,108,247,149,25,68,216,47,201,67,108,247,149,25,68,216,47,201,67,108,251,57,8,68,224,119,166,67,108,251,57,8,68,224,119,166,67,108,24,36,8,68,219,73,166,67,108,98,15,8,68,180,25,166,67,108,231,251,
	7,68,140,231,165,67,108,179,233,7,68,128,179,165,67,108,210,216,7,68,180,125,165,67,108,78,201,7,68,72,70,165,67,108,50,187,7,68,98,13,165,67,108,134,174,7,68,36,211,164,67,108,83,163,7,68,180,151,164,67,108,160,153,7,68,58,91,164,67,108,115,145,7,68,
	218,29,164,67,108,209,138,7,68,190,223,163,67,108,191,133,7,68,10,161,163,67,108,63,130,7,68,234,97,163,67,108,84,128,7,68,132,34,163,67,108,0,128,7,68,1,227,162,67,108,66,129,7,68,138,163,162,67,108,25,132,7,68,72,100,162,67,108,133,136,7,68,98,37,162,
	67,108,129,142,7,68,2,231,161,67,108,10,150,7,68,79,169,161,67,108,28,159,7,68,112,108,161,67,108,176,169,7,68,141,48,161,67,108,192,181,7,68,204,245,160,67,108,68,195,7,68,82,188,160,67,108,51,210,7,68,68,132,160,67,108,132,226,7,68,199,77,160,67,108,
	45,244,7,68,253,24,160,67,108,33,7,8,68,8,230,159,67,108,86,27,8,68,6,181,159,67,108,189,48,8,68,28,134,159,67,108,74,71,8,68,98,89,159,67,108,238,94,8,68,248,46,159,67,108,153,119,8,68,250,6,159,67,108,61,145,8,68,127,225,158,67,108,200,171,8,68,160,
	190,158,67,108,41,199,8,68,116,158,158,67,108,80,227,8,68,14,129,158,67,108,42,0,9,68,130,102,158,67,108,164,29,9,68,226,78,158,67,108,172,59,9,68,58,58,158,67,108,47,90,9,68,154,40,158,67,108,24,121,9,68,13,26,158,67,108,85,152,9,68,155,14,158,67,108,
	209,183,9,68,76,6,158,67,108,120,215,9,68,37,1,158,67,108,54,247,9,68,42,255,157,67,108,246,22,10,68,92,0,158,67,108,165,54,10,68,186,4,158,67,108,45,86,10,68,66,12,158,67,108,124,117,10,68,237,22,158,67,108,124,148,10,68,182,36,158,67,108,26,179,10,
	68,150,53,158,67,108,66,209,10,68,126,73,158,67,108,225,238,10,68,100,96,158,67,108,228,11,11,68,56,122,158,67,108,57,40,11,68,234,150,158,67,108,205,67,11,68,105,182,158,67,108,143,94,11,68,158,216,158,67,108,109,120,11,68,118,253,158,67,108,87,145,
	11,68,216,36,159,67,108,62,169,11,68,172,78,159,67,108,77,188,11,68,60,115,159,67,108,77,188,11,68,60,115,159,67,108,32,87,27,68,121,170,190,67,108,164,67,65,68,178,159,101,67,108,164,67,65,68,178,159,101,67,108,168,90,65,68,38,72,101,67,108,186,114,
	65,68,79,245,100,67,108,207,139,65,68,98,167,100,67,108,212,165,65,68,146,94,100,67,108,187,192,65,68,14,27,100,67,108,112,220,65,68,0,221,99,67,108,228,248,65,68,142,164,99,67,108,2,22,66,68,224,113,99,67,108,186,51,66,68,21,69,99,67,108,248,81,66,68,
	72,30,99,67,108,167,112,66,68,148,253,98,67,108,182,143,66,68,12,227,98,67,108,16,175,66,68,194,206,98,67,108,160,206,66,68,195,192,98,67,108,82,238,66,68,24,185,98,67,108,20,14,67,68,198,183,98,67,108,208,45,67,68,206,188,98,67,108,112,77,67,68,44,200,
	98,67,108,227,108,67,68,216,217,98,67,108,20,140,67,68,202,241,98,67,108,237,170,67,68,239,15,99,67,108,92,201,67,68,54,52,99,67,108,78,231,67,68,134,94,99,67,108,174,4,68,68,198,142,99,67,108,108,33,68,68,212,196,99,67,108,114,61,68,68,146,0,100,67,
	108,176,88,68,68,214,65,100,67,108,22,115,68,68,120,136,100,67,108,144,140,68,68,74,212,100,67,108,17,165,68,68,28,37,101,67,108,134,188,68,68,186,122,101,67,108,227,210,68,68,236,212,101,67,108,24,232,68,68,122,51,102,67,108,24,252,68,68,40,150,102,
	67,108,212,14,69,68,182,252,102,67,108,68,32,69,68,226,102,103,67,108,90,48,69,68,104,212,103,67,108,14,63,69,68,2,69,104,67,108,83,76,69,68,106,184,104,67,108,36,88,69,68,82,46,105,67,108,119,98,69,68,114,166,105,67,108,72,107,69,68,124,32,106,67,108,
	142,114,69,68,34,156,106,67,108,72,120,69,68,21,25,107,67,108,110,124,69,68,5,151,107,67,108,2,127,69,68,160,21,108,67,108,0,128,69,68,152,148,108,67,108,102,127,69,68,154,19,109,67,108,56,125,69,68,84,146,109,67,108,116,121,69,68,118,16,110,67,108,30,
	116,69,68,176,141,110,67,108,58,109,69,68,175,9,111,67,108,202,100,69,68,38,132,111,67,108,214,90,69,68,200,252,111,67,108,100,79,69,68,68,115,112,67,108,122,66,69,68,80,231,112,67,108,32,52,69,68,164,88,113,67,108,97,36,69,68,243,198,113,67,108,70,19,
	69,68,250,49,114,67,108,218,0,69,68,116,153,114,67,108,42,237,68,68,28,253,114,67,108,64,216,68,68,183,92,115,67,108,246,197,68,68,250,168,115,67,108,246,197,68,68,250,168,115,67,99,101,0,0]);


////////////////////////////////////////////////////////////


				// Panel declare part \\


////////////////////////////////////////////////////////////


// Create main settings panel.
const var pnlMainSettingsPanel = Content.addPanel("pnlMainSettingsPanel", 290 - 5, 55 - 5);
pnlMainSettingsPanel.set("width", mainSettingsPanelWidth);
pnlMainSettingsPanel.set("height", mainSettingsPanelHeight);
pnlMainSettingsPanel.set("visible", false);

// Create sub-panel settings header.
const var mainSettingsHeader = Content.addPanel("mainSettingsHeader", 5, 5);
mainSettingsHeader.set("width", 210 + 10);
mainSettingsHeader.set("height", 41 + 10);

// Declare "Interface" settings panel.
const var pnlMainInterfaceSettings = Content.addPanel("pnlMainInterfaceSettings", 0 + 5, 51);
pnlMainInterfaceSettings.set("width", 210 + 10);
pnlMainInterfaceSettings.set("height", 238 + 10);
pnlMainInterfaceSettings.set("visible", false);

// Declare "Engine" settings panel.
const var pnlMainEngineSettings = Content.addPanel("pnlMainEngineSettings", 0 + 5, 51);
pnlMainEngineSettings.set("width", 210 + 10);
pnlMainEngineSettings.set("height", 162 + 10);
pnlMainEngineSettings.set("visible", false);

// Declare "Data" settings panel.
const var pnlMainDataSettings = Content.addPanel("pnlMainDataSettings", 0 + 5, 51);
pnlMainDataSettings.set("width", 210 + 10);
pnlMainDataSettings.set("height", 69 + 10);
pnlMainDataSettings.set("visible", false);


////////////////////////////////////////////////////////////


		// Settings tab controls declare part \\


////////////////////////////////////////////////////////////


// "Close" button.
const var btnMainSettingsHeaderClose = Content.addButton("btnMainSettingsHeaderClose", 193 + 5, 3 + 5);
btnMainSettingsHeaderClose.set("width", 14);
btnMainSettingsHeaderClose.set("height", btnMainSettingsHeaderClose.get("width"));
const var btnMainSettingsHeaderCloseLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderClose.setLocalLookAndFeel(btnMainSettingsHeaderCloseLaf);
btnMainSettingsHeaderClose.set("radioGroup", 0);
btnMainSettingsHeaderClose.set("isMomentary", true);
btnMainSettingsHeaderClose.set("defaultValue", 0);
btnMainSettingsHeaderClose.set("enableMidiLearn", false);
btnMainSettingsHeaderClose.set("saveInPreset", true);

// "About" button.
const var btnMainSettingsHeaderAbout = Content.addButton("btnMainSettingsHeaderAbout", 3 + 5, 3 + 5);
btnMainSettingsHeaderAbout.set("width", 14);
btnMainSettingsHeaderAbout.set("height", btnMainSettingsHeaderAbout.get("width"));
const var btnMainSettingsHeaderAboutLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderAbout.setLocalLookAndFeel(btnMainSettingsHeaderAboutLaf);
btnMainSettingsHeaderAbout.set("radioGroup", 0);
btnMainSettingsHeaderAbout.set("isMomentary", true);
btnMainSettingsHeaderAbout.set("defaultValue", 0);
btnMainSettingsHeaderAbout.set("enableMidiLearn", false);
btnMainSettingsHeaderAbout.set("saveInPreset", true);

// "Interface" button.
const var btnMainSettingsHeaderInterface = Content.addButton("btnMainSettingsHeaderInterface", 41 + 5, 24 + 5);
btnMainSettingsHeaderInterface.set("width", 40);
btnMainSettingsHeaderInterface.set("height", 14);
const var btnMainSettingsHeaderInterfaceLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderInterface.setLocalLookAndFeel(btnMainSettingsHeaderInterfaceLaf);
btnMainSettingsHeaderInterface.set("radioGroup", 1);
btnMainSettingsHeaderInterface.set("isMomentary", false);
btnMainSettingsHeaderInterface.set("defaultValue", 1);
btnMainSettingsHeaderInterface.set("enableMidiLearn", false);
btnMainSettingsHeaderInterface.set("saveInPreset", true);

// "Engine" button.
const var btnMainSettingsHeaderEngine = Content.addButton("btnMainSettingsHeaderEngine", 85 + 5, 24 + 5);
btnMainSettingsHeaderEngine.set("width", 40);
btnMainSettingsHeaderEngine.set("height", 14);
const var btnMainSettingsHeaderEngineLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderEngine.setLocalLookAndFeel(btnMainSettingsHeaderEngineLaf);
btnMainSettingsHeaderEngine.set("radioGroup", 1);
btnMainSettingsHeaderEngine.set("isMomentary", false);
btnMainSettingsHeaderEngine.set("enableMidiLearn", false);
btnMainSettingsHeaderEngine.set("saveInPreset", true);

// "Data" button.
const var btnMainSettingsHeaderData = Content.addButton("btnMainSettingsHeaderData", 129 + 5, 24 + 5);
btnMainSettingsHeaderData.set("width", 40);
btnMainSettingsHeaderData.set("height", 14);
const var btnMainSettingsHeaderDataLaf = Content.createLocalLookAndFeel();
btnMainSettingsHeaderData.setLocalLookAndFeel(btnMainSettingsHeaderDataLaf);
btnMainSettingsHeaderData.set("radioGroup", 1);
btnMainSettingsHeaderData.set("isMomentary", false);
btnMainSettingsHeaderData.set("enableMidiLearn", false);
btnMainSettingsHeaderData.set("saveInPreset", true);


////////////////////////////////////////////////////////////


		// Interface tab controls declare part \\


////////////////////////////////////////////////////////////

// Middle C.
const var knbSettingsInterfaceMiddleC = Content.addKnob("knbSettingsInterfaceMiddleC", 5 + 5, 5 + 5);
knbSettingsInterfaceMiddleC.set("width", 200);
knbSettingsInterfaceMiddleC.set("height", 33);
knbSettingsInterfaceMiddleC.set("min", 3);
knbSettingsInterfaceMiddleC.set("max", 5);
knbSettingsInterfaceMiddleC.set("mode", "Linear");
knbSettingsInterfaceMiddleC.set("style", "Knob");
knbSettingsInterfaceMiddleC.set("stepSize", 1.0);
knbSettingsInterfaceMiddleC.set("middlePosition", 4);
knbSettingsInterfaceMiddleC.set("defaultValue", 4);
knbSettingsInterfaceMiddleC.set("showTextBox", false);
knbSettingsInterfaceMiddleC.set("enableMidiLearn", false);
knbSettingsInterfaceMiddleC.set("saveInPreset", false);
knbSettingsInterfaceMiddleC.set("sendValueOnDrag", true);
knbSettingsInterfaceMiddleC.set("showValuePopup", "No");
knbSettingsInterfaceMiddleC.set("mouseSensitivity", 0.10);
knbSettingsInterfaceMiddleC.set("dragDirection", "Diagonal");
const var knbSettingsInterfaceMiddleCLaf = Content.createLocalLookAndFeel();
knbSettingsInterfaceMiddleC.setLocalLookAndFeel(knbSettingsInterfaceMiddleCLaf);
const var knbSettingsInterfaceMiddleCMod = knbSettingsInterfaceMiddleC.createModifiers();
knbSettingsInterfaceMiddleC.setModifiers(knbSettingsInterfaceMiddleCMod.ResetToDefault, knbSettingsInterfaceMiddleCMod.ctrlDown);
knbSettingsInterfaceMiddleC.setModifiers(knbSettingsInterfaceMiddleCMod.TextInput, knbSettingsInterfaceMiddleCMod.doubleClick);
knbSettingsInterfaceMiddleC.setModifiers(knbSettingsInterfaceMiddleCMod.FineTune, knbSettingsInterfaceMiddleCMod.shiftDown);



// Soft pedal CC.
const var knbSettingsInterfaceSoftPedalCC = Content.addKnob("knbSettingsInterfaceSoftPedalCC", 5 + 5, 43 + 5);
knbSettingsInterfaceSoftPedalCC.set("width", 200);
knbSettingsInterfaceSoftPedalCC.set("height", 33);
knbSettingsInterfaceSoftPedalCC.set("min", 1);
knbSettingsInterfaceSoftPedalCC.set("max", 127);
knbSettingsInterfaceSoftPedalCC.set("mode", "Linear");
knbSettingsInterfaceSoftPedalCC.set("style", "Knob");
knbSettingsInterfaceSoftPedalCC.set("stepSize", 1.0);
knbSettingsInterfaceSoftPedalCC.set("middlePosition", 64);
knbSettingsInterfaceSoftPedalCC.set("defaultValue", 67);
knbSettingsInterfaceSoftPedalCC.set("showTextBox", false);
knbSettingsInterfaceSoftPedalCC.set("enableMidiLearn", false);
knbSettingsInterfaceSoftPedalCC.set("saveInPreset", false);
knbSettingsInterfaceSoftPedalCC.set("sendValueOnDrag", true);
knbSettingsInterfaceSoftPedalCC.set("showValuePopup", "No");
knbSettingsInterfaceSoftPedalCC.set("mouseSensitivity", 1);
knbSettingsInterfaceSoftPedalCC.set("dragDirection", "Diagonal");
const var knbSettingsInterfaceSoftPedalCCLaf = Content.createLocalLookAndFeel();
knbSettingsInterfaceSoftPedalCC.setLocalLookAndFeel(knbSettingsInterfaceSoftPedalCCLaf);
const var knbSettingsInterfaceSoftPedalCCMod = knbSettingsInterfaceSoftPedalCC.createModifiers();
knbSettingsInterfaceSoftPedalCC.setModifiers(knbSettingsInterfaceSoftPedalCCMod.ResetToDefault, knbSettingsInterfaceSoftPedalCCMod.ctrlDown);
knbSettingsInterfaceSoftPedalCC.setModifiers(knbSettingsInterfaceSoftPedalCCMod.TextInput, knbSettingsInterfaceSoftPedalCCMod.doubleClick);
knbSettingsInterfaceSoftPedalCC.setModifiers(knbSettingsInterfaceSoftPedalCCMod.FineTune, knbSettingsInterfaceSoftPedalCCMod.shiftDown);

// Sostenuto pedal CC.
const var knbSettingsInterfaceSostenutoPedalCC = Content.addKnob("knbSettingsInterfaceSostenutoPedalCC", 5 + 5, 81 + 5);
knbSettingsInterfaceSostenutoPedalCC.set("width", 200);
knbSettingsInterfaceSostenutoPedalCC.set("height", 33);
knbSettingsInterfaceSostenutoPedalCC.set("min", 1);
knbSettingsInterfaceSostenutoPedalCC.set("max", 127);
knbSettingsInterfaceSostenutoPedalCC.set("mode", "Linear");
knbSettingsInterfaceSostenutoPedalCC.set("style", "Knob");
knbSettingsInterfaceSostenutoPedalCC.set("stepSize", 1.0);
knbSettingsInterfaceSostenutoPedalCC.set("middlePosition", 64);
knbSettingsInterfaceSostenutoPedalCC.set("defaultValue", 66);
knbSettingsInterfaceSostenutoPedalCC.set("showTextBox", false);
knbSettingsInterfaceSostenutoPedalCC.set("enableMidiLearn", false);
knbSettingsInterfaceSostenutoPedalCC.set("saveInPreset", false);
knbSettingsInterfaceSostenutoPedalCC.set("sendValueOnDrag", true);
knbSettingsInterfaceSostenutoPedalCC.set("showValuePopup", "No");
knbSettingsInterfaceSostenutoPedalCC.set("mouseSensitivity", 1);
knbSettingsInterfaceSostenutoPedalCC.set("dragDirection", "Diagonal");
const var knbSettingsInterfaceSostenutoPedalCCLaf = Content.createLocalLookAndFeel();
knbSettingsInterfaceSostenutoPedalCC.setLocalLookAndFeel(knbSettingsInterfaceSostenutoPedalCCLaf);
const var knbSettingsInterfaceSostenutoPedalCCMod = knbSettingsInterfaceSostenutoPedalCC.createModifiers();
knbSettingsInterfaceSostenutoPedalCC.setModifiers(knbSettingsInterfaceSostenutoPedalCCMod.ResetToDefault, knbSettingsInterfaceSostenutoPedalCCMod.ctrlDown);
knbSettingsInterfaceSostenutoPedalCC.setModifiers(knbSettingsInterfaceSostenutoPedalCCMod.TextInput, knbSettingsInterfaceSostenutoPedalCCMod.doubleClick);
knbSettingsInterfaceSostenutoPedalCC.setModifiers(knbSettingsInterfaceSostenutoPedalCCMod.FineTune, knbSettingsInterfaceSostenutoPedalCCMod.shiftDown);

// Sustain pedal CC.
const var knbSettingsInterfaceSustainPedalCC = Content.addKnob("knbSettingsInterfaceSustainPedalCC", 5 + 5, 119 + 5);
knbSettingsInterfaceSustainPedalCC.set("width", 200);
knbSettingsInterfaceSustainPedalCC.set("height", 33);
knbSettingsInterfaceSustainPedalCC.set("min", 1);
knbSettingsInterfaceSustainPedalCC.set("max", 127);
knbSettingsInterfaceSustainPedalCC.set("mode", "Linear");
knbSettingsInterfaceSustainPedalCC.set("style", "Knob");
knbSettingsInterfaceSustainPedalCC.set("stepSize", 1.0);
knbSettingsInterfaceSustainPedalCC.set("middlePosition", 64);
knbSettingsInterfaceSustainPedalCC.set("defaultValue", 64);
knbSettingsInterfaceSustainPedalCC.set("showTextBox", false);
knbSettingsInterfaceSustainPedalCC.set("enableMidiLearn", false);
knbSettingsInterfaceSustainPedalCC.set("saveInPreset", false);
knbSettingsInterfaceSustainPedalCC.set("sendValueOnDrag", true);
knbSettingsInterfaceSustainPedalCC.set("showValuePopup", "No");
knbSettingsInterfaceSustainPedalCC.set("mouseSensitivity", 1);
knbSettingsInterfaceSustainPedalCC.set("dragDirection", "Diagonal");
const var knbSettingsInterfaceSustainPedalCCLaf = Content.createLocalLookAndFeel();
knbSettingsInterfaceSustainPedalCC.setLocalLookAndFeel(knbSettingsInterfaceSustainPedalCCLaf);
const var knbSettingsInterfaceSustainPedalCCMod = knbSettingsInterfaceSustainPedalCC.createModifiers();
knbSettingsInterfaceSustainPedalCC.setModifiers(knbSettingsInterfaceSustainPedalCCMod.ResetToDefault, knbSettingsInterfaceSustainPedalCCMod.ctrlDown);
knbSettingsInterfaceSustainPedalCC.setModifiers(knbSettingsInterfaceSustainPedalCCMod.TextInput, knbSettingsInterfaceSustainPedalCCMod.doubleClick);
knbSettingsInterfaceSustainPedalCC.setModifiers(knbSettingsInterfaceSustainPedalCCMod.FineTune, knbSettingsInterfaceSustainPedalCCMod.shiftDown);

// Sustain pedal active.
const var btnSettingsInterfaceSustainPedalActivate = Content.addButton("btnSettingsInterfaceSustainPedalActivate", 5 + 5, 157 + 5);
btnSettingsInterfaceSustainPedalActivate.set("width", 200);
btnSettingsInterfaceSustainPedalActivate.set("height", 22);
btnSettingsInterfaceSustainPedalActivate.set("defaultValue", 1);
btnSettingsInterfaceSustainPedalActivate.set("enableMidiLearn", false);
btnSettingsInterfaceSustainPedalActivate.set("saveInPreset", false);
const var btnSettingsInterfaceSustainPedalActivateLaf = Content.createLocalLookAndFeel();
btnSettingsInterfaceSustainPedalActivate.setLocalLookAndFeel(btnSettingsInterfaceSustainPedalActivateLaf);

// Use OpenGL.
const var btnSettingsInterfaceUseOpenGLRenderer = Content.addButton("btnSettingsInterfaceUseOpenGLRenderer", 5 + 5, 184 + 5);
btnSettingsInterfaceUseOpenGLRenderer.set("width", 200);
btnSettingsInterfaceUseOpenGLRenderer.set("height", 22);
btnSettingsInterfaceUseOpenGLRenderer.set("defaultValue", 0);
btnSettingsInterfaceUseOpenGLRenderer.set("enableMidiLearn", false);
btnSettingsInterfaceUseOpenGLRenderer.set("saveInPreset", false);
const var btnSettingsInterfaceUseOpenGLRendererLaf = Content.createLocalLookAndFeel();
btnSettingsInterfaceUseOpenGLRenderer.setLocalLookAndFeel(btnSettingsInterfaceUseOpenGLRendererLaf);

// Dynamic interface scaling.
const var btnSettingsInterfaceDynamicUIScaling = Content.addButton("btnSettingsInterfaceDynamicUIScaling", 5 + 5, 211 + 5);
btnSettingsInterfaceDynamicUIScaling.set("width", 200);
btnSettingsInterfaceDynamicUIScaling.set("height", 22);
btnSettingsInterfaceDynamicUIScaling.set("defaultValue", 0);
btnSettingsInterfaceDynamicUIScaling.set("enableMidiLearn", false);
btnSettingsInterfaceDynamicUIScaling.set("saveInPreset", false);
const var btnSettingsInterfaceDynamicUIScalingLaf = Content.createLocalLookAndFeel();
btnSettingsInterfaceDynamicUIScaling.setLocalLookAndFeel(btnSettingsInterfaceDynamicUIScalingLaf);

// Default preload size. (1536, 2048, 3072, 4096, 8192, 16384, 32768).
const var knbSettingsEngineDefaultPreloadSize = Content.addKnob("knbSettingsEngineDefaultPreloadSize", 5 + 5, 5 + 5);
knbSettingsEngineDefaultPreloadSize.set("width", 200);
knbSettingsEngineDefaultPreloadSize.set("height", 33);
knbSettingsEngineDefaultPreloadSize.set("min", 1536);
knbSettingsEngineDefaultPreloadSize.set("max", 32768);
knbSettingsEngineDefaultPreloadSize.set("mode", "Linear");
knbSettingsEngineDefaultPreloadSize.set("style", "Knob");
knbSettingsEngineDefaultPreloadSize.set("stepSize", 512.0);
knbSettingsEngineDefaultPreloadSize.set("middlePosition", 8192);
knbSettingsEngineDefaultPreloadSize.set("defaultValue", 8192);
knbSettingsEngineDefaultPreloadSize.set("showTextBox", false);
knbSettingsEngineDefaultPreloadSize.set("enableMidiLearn", false);
knbSettingsEngineDefaultPreloadSize.set("saveInPreset", false);
knbSettingsEngineDefaultPreloadSize.set("sendValueOnDrag", true);
knbSettingsEngineDefaultPreloadSize.set("showValuePopup", "No");
knbSettingsEngineDefaultPreloadSize.set("mouseSensitivity", 0.50);
knbSettingsEngineDefaultPreloadSize.set("dragDirection", "Diagonal");
const var knbSettingsEngineDefaultPreloadSizeLaf = Content.createLocalLookAndFeel();
knbSettingsEngineDefaultPreloadSize.setLocalLookAndFeel(knbSettingsEngineDefaultPreloadSizeLaf);
const var knbSettingsEngineDefaultPreloadSizeMod = knbSettingsEngineDefaultPreloadSize.createModifiers();
knbSettingsEngineDefaultPreloadSize.setModifiers(knbSettingsEngineDefaultPreloadSizeMod.ResetToDefault, knbSettingsEngineDefaultPreloadSizeMod.ctrlDown);
knbSettingsEngineDefaultPreloadSize.setModifiers(knbSettingsEngineDefaultPreloadSizeMod.TextInput, knbSettingsEngineDefaultPreloadSizeMod.doubleClick);
knbSettingsEngineDefaultPreloadSize.setModifiers(knbSettingsEngineDefaultPreloadSizeMod.FineTune, knbSettingsEngineDefaultPreloadSizeMod.shiftDown);

// Buffer size. (1024, 1536, 2028, 3072, 4096, 8192, 16384).
const var knbSettingsEngineBufferSize = Content.addKnob("knbSettingsEngineBufferSize", 5 + 5, 43 + 5);
knbSettingsEngineBufferSize.set("width", 200);
knbSettingsEngineBufferSize.set("height", 33);
knbSettingsEngineBufferSize.set("min", 1024);
knbSettingsEngineBufferSize.set("max", 16384);
knbSettingsEngineBufferSize.set("mode", "Linear");
knbSettingsEngineBufferSize.set("style", "Knob");
knbSettingsEngineBufferSize.set("stepSize", 512.0);
knbSettingsEngineBufferSize.set("middlePosition", 4096);
knbSettingsEngineBufferSize.set("defaultValue", 4096);
knbSettingsEngineBufferSize.set("showTextBox", false);
knbSettingsEngineBufferSize.set("enableMidiLearn", false);
knbSettingsEngineBufferSize.set("saveInPreset", false);
knbSettingsEngineBufferSize.set("sendValueOnDrag", true);
knbSettingsEngineBufferSize.set("showValuePopup", "No");
knbSettingsEngineBufferSize.set("mouseSensitivity", 0.50);
knbSettingsEngineBufferSize.set("dragDirection", "Diagonal");
const var knbSettingsEngineBufferSizeLaf = Content.createLocalLookAndFeel();
knbSettingsEngineBufferSize.setLocalLookAndFeel(knbSettingsEngineBufferSizeLaf);
const var knbSettingsEngineBufferSizeMod = knbSettingsEngineBufferSize.createModifiers();
knbSettingsEngineBufferSize.setModifiers(knbSettingsEngineBufferSizeMod.ResetToDefault, knbSettingsEngineBufferSizeMod.ctrlDown);
knbSettingsEngineBufferSize.setModifiers(knbSettingsEngineBufferSizeMod.TextInput, knbSettingsEngineBufferSizeMod.doubleClick);
knbSettingsEngineBufferSize.setModifiers(knbSettingsEngineBufferSizeMod.FineTune, knbSettingsEngineBufferSizeMod.shiftDown);

// Delete duplicate voices (Release).
const var btnSettingsEngineDeleteDuplicateVoicesRel = Content.addButton("btnSettingsEngineDeleteDuplicateVoicesRel", 5 + 5, 81 + 5);
btnSettingsEngineDeleteDuplicateVoicesRel.set("width", 200);
btnSettingsEngineDeleteDuplicateVoicesRel.set("height", 22);
btnSettingsEngineDeleteDuplicateVoicesRel.set("defaultValue", 1);
btnSettingsEngineDeleteDuplicateVoicesRel.set("enableMidiLearn", false);
btnSettingsEngineDeleteDuplicateVoicesRel.set("saveInPreset", false);
const var btnSettingsEngineDeleteDuplicateVoicesRelLaf = Content.createLocalLookAndFeel();
btnSettingsEngineDeleteDuplicateVoicesRel.setLocalLookAndFeel(btnSettingsEngineDeleteDuplicateVoicesRelLaf);

// Delete duplicate voices (Mic).
const var btnSettingsEngineDeleteDuplicateVoicesMic = Content.addButton("btnSettingsEngineDeleteDuplicateVoicesMic", 5 + 5, 108 + 5);
btnSettingsEngineDeleteDuplicateVoicesMic.set("width", 200);
btnSettingsEngineDeleteDuplicateVoicesMic.set("height", 22);
btnSettingsEngineDeleteDuplicateVoicesMic.set("defaultValue", 0);
btnSettingsEngineDeleteDuplicateVoicesMic.set("enableMidiLearn", false);
btnSettingsEngineDeleteDuplicateVoicesMic.set("saveInPreset", false);
const var btnSettingsEngineDeleteDuplicateVoicesMicLaf = Content.createLocalLookAndFeel();
btnSettingsEngineDeleteDuplicateVoicesMic.setLocalLookAndFeel(btnSettingsEngineDeleteDuplicateVoicesMicLaf);

// Unload samples with mixer channels.
const var btnSettingsEngineUnloadSamplesWidthMixerChannels = Content.addButton("btnSettingsEngineUnloadSamplesWidthMixerChannels", 5 + 5, 135 + 5);
btnSettingsEngineUnloadSamplesWidthMixerChannels.set("width", 200);
btnSettingsEngineUnloadSamplesWidthMixerChannels.set("height", 22);
btnSettingsEngineUnloadSamplesWidthMixerChannels.set("defaultValue", 1);
btnSettingsEngineUnloadSamplesWidthMixerChannels.set("enableMidiLearn", false);
btnSettingsEngineUnloadSamplesWidthMixerChannels.set("saveInPreset", false);
const var btnSettingsEngineUnloadSamplesWidthMixerChannelsLaf = Content.createLocalLookAndFeel();
btnSettingsEngineUnloadSamplesWidthMixerChannels.setLocalLookAndFeel(btnSettingsEngineUnloadSamplesWidthMixerChannelsLaf);

// Select drive type (0: SSD, 1: HDD).
const var knbSettingsEngineSetDriveType = Content.addKnob("knbSettingsEngineSetDriveType", 5 + 5, 5 + 5);
knbSettingsEngineSetDriveType.set("width", 200);
knbSettingsEngineSetDriveType.set("height", 33);
knbSettingsEngineSetDriveType.set("min", 0);
knbSettingsEngineSetDriveType.set("max", 1);
knbSettingsEngineSetDriveType.set("mode", "Linear");
knbSettingsEngineSetDriveType.set("style", "Knob");
knbSettingsEngineSetDriveType.set("stepSize", 1.0);
knbSettingsEngineSetDriveType.set("middlePosition", 0.50);
knbSettingsEngineSetDriveType.set("defaultValue", 0);
knbSettingsEngineSetDriveType.set("showTextBox", false);
knbSettingsEngineSetDriveType.set("enableMidiLearn", false);
knbSettingsEngineSetDriveType.set("saveInPreset", false);
knbSettingsEngineSetDriveType.set("sendValueOnDrag", true);
knbSettingsEngineSetDriveType.set("showValuePopup", "No");
knbSettingsEngineSetDriveType.set("mouseSensitivity", 0.05);
knbSettingsEngineSetDriveType.set("dragDirection", "Diagonal");
const var knbSettingsEngineSetDriveTypeLaf = Content.createLocalLookAndFeel();
knbSettingsEngineSetDriveType.setLocalLookAndFeel(knbSettingsEngineSetDriveTypeLaf);
const var knbSettingsEngineSetDriveTypeMod = knbSettingsEngineSetDriveType.createModifiers();
knbSettingsEngineSetDriveType.setModifiers(knbSettingsEngineSetDriveTypeMod.ResetToDefault, knbSettingsEngineSetDriveTypeMod.ctrlDown);
knbSettingsEngineSetDriveType.setModifiers(knbSettingsEngineSetDriveTypeMod.TextInput, knbSettingsEngineSetDriveTypeMod.doubleClick);
knbSettingsEngineSetDriveType.setModifiers(knbSettingsEngineSetDriveTypeMod.FineTune, knbSettingsEngineSetDriveTypeMod.shiftDown);

// Set samples folder.
const var btnSettingsEngineSetSamplesFolder = Content.addButton("btnSettingsEngineSetSamplesFolder", 5 + 5, 43 + 5);
btnSettingsEngineSetSamplesFolder.set("width", 200);
btnSettingsEngineSetSamplesFolder.set("height", 22);
btnSettingsEngineSetSamplesFolder.set("defaultValue", 0);
btnSettingsEngineSetSamplesFolder.set("enableMidiLearn", false);
btnSettingsEngineSetSamplesFolder.set("saveInPreset", false);
btnSettingsEngineSetSamplesFolder.set("isMomentary", true);
const var btnSettingsEngineSetSamplesFolderLaf = Content.createLocalLookAndFeel();
btnSettingsEngineSetSamplesFolder.setLocalLookAndFeel(btnSettingsEngineSetSamplesFolderLaf);



////////////////////////////////////////////////////////////


					// Settings part \\


////////////////////////////////////////////////////////////

/*

inline function defaultSettingsExporter()
{
	if (SettingsState == 0)
	{
		PluginSettings = {
			"MiddleCdefaultValue": knbSettingsInterfaceMiddleC.get("defaultValue"),
			"SoftPedalCCdefaultValue": knbSettingsInterfaceSoftPedalCC.get("defaultValue"), 
			"SostenutoPedalCCdefaultValue": knbSettingsInterfaceSostenutoPedalCC.get("defaultValue"), 
			"SustainPedalCCdefaultValue": knbSettingsInterfaceSustainPedalCC.get("defaultValue"), 
			"ActivateSustainPedaldefaultValue": btnSettingsInterfaceSustainPedalActivate.get("defaultValue"),
			"UseOpenGLdefaultValue": btnSettingsInterfaceUseOpenGLRenderer.get("defaultValue"),
			"DynammicUIScalingdefaultValue": btnSettingsInterfaceDynamicUIScaling.get("defaultValue"),
			"PreloadSizedefaultValue": knbSettingsEngineDefaultPreloadSize.get("defaultValue"),
			"BufferSizedefaultValue": knbSettingsEngineBufferSize.get("defaultValue"),
			"DeleteDupVoicesRTdefaultValue": btnSettingsEngineDeleteDuplicateVoicesRel.get("defaultValue"),
			"DeleteDupVoicesMicdefaultValue": btnSettingsEngineDeleteDuplicateVoicesMic.get("defaultValue"),
			"UnloadSamplesWithMixerChannelsdefaultValue": btnSettingsEngineUnloadSamplesWidthMixerChannels.get("defaultValue"),
			"SetDriveTypedefaultValue": knbSettingsEngineSetDriveType.get("defaultValue")};
		
		// Dump settings.
		Engine.dumpAsJSON(PluginSettings, SettingsPath);
	}
}

// Export user settings.
inline function userSettingsExporter()
{	
	
	if (SettingsState == 1)
	{
		
		// Set values.
		PluginSettings = {
			"MiddleCdefaultValue": knbSettingsInterfaceMiddleC.getValue(),
			"SoftPedalCCdefaultValue": knbSettingsInterfaceSoftPedalCC.getValue(), 
			"SostenutoPedalCCdefaultValue": knbSettingsInterfaceSostenutoPedalCC.getValue(), 
			"SustainPedalCCdefaultValue": knbSettingsInterfaceSustainPedalCC.getValue(), 
			"ActivateSustainPedaldefaultValue": btnSettingsInterfaceSustainPedalActivate.getValue(),
			"UseOpenGLdefaultValue": btnSettingsInterfaceUseOpenGLRenderer.getValue(),
			"DynammicUIScalingdefaultValue": btnSettingsInterfaceDynamicUIScaling.getValue(),
			"PreloadSizedefaultValue": knbSettingsEngineDefaultPreloadSize.getValue(),
			"BufferSizedefaultValue": knbSettingsEngineBufferSize.getValue(),
			"DeleteDupVoicesRTdefaultValue": btnSettingsEngineDeleteDuplicateVoicesRel.getValue(),
			"DeleteDupVoicesMicdefaultValue": btnSettingsEngineDeleteDuplicateVoicesMic.getValue(),
			"UnloadSamplesWithMixerChannelsdefaultValue": btnSettingsEngineUnloadSamplesWidthMixerChannels.getValue(),
			"SetDriveTypedefaultValue": knbSettingsEngineSetDriveType.getValue()};
			
		// Dump settings.
		Engine.dumpAsJSON(PluginSettings, SettingsPath);
			
	}
}

// Set parameters.
function settingsLoader()
{
	
	// Middle C set value.
	knbSettingsInterfaceMiddleC.setValue(PluginSettings.MiddleCdefaultValue);
	knbSettingsInterfaceMiddleC.updateValueFromProcessorConnection();
	onknbSettingsInterfaceMiddleCControl(component, value);
	
	// Soft Pedal CC set value.
	knbSettingsInterfaceSoftPedalCC.setValue(PluginSettings.SoftPedalCCdefaultValue);
	knbSettingsInterfaceSoftPedalCC.updateValueFromProcessorConnection();
	
	// Sost Pedal CC set value.
	knbSettingsInterfaceSostenutoPedalCC.setValue(PluginSettings.SostenutoPedalCCdefaultValue);
	knbSettingsInterfaceSostenutoPedalCC.updateValueFromProcessorConnection();
	
	// Sus Pedal CC set value.
	knbSettingsInterfaceSustainPedalCC.setValue(PluginSettings.SustainPedalCCdefaultValue);
	knbSettingsInterfaceSustainPedalCC.updateValueFromProcessorConnection();
	
	// Activate Sus Pedal set value.
	btnSettingsInterfaceSustainPedalActivate.setValue(PluginSettings.ActivateSustainPedaldefaultValue);
	
	// Use OpenGL set value.
	btnSettingsInterfaceUseOpenGLRenderer.setValue(PluginSettings.UseOpenGLdefaultValue);
	btnSettingsInterfaceUseOpenGLRenderer.updateValueFromProcessorConnection();
	onbtnSettingsInterfaceUseOpenGLRendererControl(component, value);
	
	// Dynamic UI Scaling set value.
	btnSettingsInterfaceDynamicUIScaling.setValue(PluginSettings.DynammicUIScalingdefaultValue);
	btnSettingsInterfaceDynamicUIScaling.updateValueFromProcessorConnection();
	onbtnSettingsInterfaceDynamicUIScalingControl(component, value);
	
	// Default Preload Size set value.
	knbSettingsEngineDefaultPreloadSize.setValue(PluginSettings.PreloadSizedefaultValue);
	knbSettingsEngineDefaultPreloadSize.updateValueFromProcessorConnection();
	onknbSettingsEngineDefaultPreloadSizeControl(component, value);
	
	// Buffer Size set value.
	knbSettingsEngineBufferSize.setValue(PluginSettings.BufferSizedefaultValue);
	onknbSettingsEngineBufferSizeControl(component, value);
	
	// Delete Duplicate Voices (Releases) set value.
	btnSettingsEngineDeleteDuplicateVoicesRel.setValue(PluginSettings.DeleteDupVoicesRTdefaultValue);
	onbtnSettingsEngineDeleteDuplicateVoicesRelControl(component, value);
	
	// Delete Duplicate Voices (Mic) set value.
	btnSettingsEngineDeleteDuplicateVoicesMic.setValue(PluginSettings.DeleteDupVoicesMicdefaultValue);
	onbtnSettingsEngineDeleteDuplicateVoicesMicControl(component, value);
	
	// Unload Samples With Mixer Channels set value.
	btnSettingsEngineUnloadSamplesWidthMixerChannels.setValue(PluginSettings.UnloadSamplesWithMixerChannelsdefaultValue);
	
	// Select Drive Type set value.
	knbSettingsEngineSetDriveType.setValue(PluginSettings.SetDriveTypedefaultValue);
	onknbSettingsEngineSetDriveTypeControl(component, value);
	
	Console.print("It is out!");
		
}

*/

////////////////////////////////////////////////////////////


				// Paint panels part \\


////////////////////////////////////////////////////////////



// Create main settings Paint routine object.
pnlMainSettingsPanel.setPaintRoutine(function(g)
{
	
	// Declare assistant variables.
	var mainSettingsPaneelCornersData = 10;
	var mainSettingsPanelBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainSettingsPanelShadowsRadius = 2;
	var mainSettingsPanelShadowArea = Content.createPath();
	mainSettingsPanelShadowArea.addRoundedRectangle(mainSettingsPanelBgArea, mainSettingsPaneelCornersData);
	
	// Draw blur.
	g.beginLayer(true);
	g.gaussianBlur(App.blurAm);
	g.applyMask(mainSettingsPanelShadowArea, [mainSettingsPanelBgArea[1] * Settings.getZoomLevel(), mainSettingsPanelBgArea[1] * Settings.getZoomLevel(), mainSettingsPanelBgArea[2] * Settings.getZoomLevel(), mainSettingsPanelBgArea[3] * Settings.getZoomLevel()], false);
	g.endLayer();
	
	// Draw shadows.
	g.beginLayer(false);
	g.drawDropShadowFromPath(mainSettingsPanelShadowArea, mainSettingsPanelBgArea, Colours.withAlpha(0x000000, 0.25), mainSettingsPanelShadowsRadius, [0, 0]);
	g.applyMask(mainSettingsPanelShadowArea, [mainSettingsPanelBgArea[1] * Settings.getZoomLevel(), mainSettingsPanelBgArea[1] * Settings.getZoomLevel(), mainSettingsPanelBgArea[2] * Settings.getZoomLevel(), mainSettingsPanelBgArea[3] * Settings.getZoomLevel()], true);
	g.endLayer();
	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainSettingsPanelBgArea, mainSettingsPaneelCornersData);
	
});

// Create sub-panel settings header Paint routine object.
mainSettingsHeader.setPaintRoutine(function(g)
{

 	// Declare assistant variables.
 	var mainSettingsHeaderCornersData = 5;
 	var mainSettingsHeaderBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
 	var mainSettingsHeaderShadowsRadius = 2;
 	var mainSettingsHeaderShadowArea = Content.createPath();
	mainSettingsHeaderShadowArea.addRoundedRectangle(mainSettingsHeaderBgArea, mainSettingsHeaderCornersData);
 	
 	// Draw shadows.
	g.drawDropShadowFromPath(mainSettingsHeaderShadowArea, mainSettingsHeaderBgArea, Colours.withAlpha(0x000000, 0.25), mainSettingsHeaderShadowsRadius, [0, 0]);
	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainSettingsHeaderBgArea, mainSettingsHeaderCornersData);
 	
 	// Draw settings title.
 	var mainSettingsHeaderTitleArea = [75 + 5, 3 + 5, 60, 14];
 	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
 	g.fillRoundedRectangle(mainSettingsHeaderTitleArea, 5);
 	g.setColour(Colours.withAlpha(0x000000, 0.80));
 	g.setFont("Rajdhani", 13);
 	g.drawAlignedText("Settings", mainSettingsHeaderTitleArea, "centred");
 	
 	// Draw separator.
 	var maintSettingsHeaderSeparatorLineArea = [5 + 5, 20 + 5, 200, 1];
 	g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
 	g.fillRoundedRectangle(maintSettingsHeaderSeparatorLineArea, 0.50);
 	
});

// Draw Interface settings container panel.
pnlMainInterfaceSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainInterfaceSettingsCornersData = 5;
	var mainInterfaceSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainInterfaceSettingsShadowsRadius = 2;
	var mainInterfaceSettingsShadowArea = Content.createPath();
	mainInterfaceSettingsShadowArea.addRoundedRectangle(mainInterfaceSettingsBgArea, mainInterfaceSettingsCornersData);
	  	
	// Draw shadows.
	g.drawDropShadowFromPath(mainInterfaceSettingsShadowArea, mainInterfaceSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainInterfaceSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainInterfaceSettingsBgArea, mainInterfaceSettingsCornersData);
});

// Draw Engine settings container panel.
pnlMainEngineSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainEngineSettingsCornersData = 5;
	var mainEngineSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainEngineSettingsShadowsRadius = 2;
	  	
	// Draw shadows.
	var mainEngineSettingsShadowArea = Content.createPath();
	mainEngineSettingsShadowArea.addRoundedRectangle(mainEngineSettingsBgArea, mainEngineSettingsCornersData);
	g.drawDropShadowFromPath(mainEngineSettingsShadowArea, mainEngineSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainEngineSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainEngineSettingsBgArea, mainEngineSettingsCornersData);
});

// Draw Data settings container panel.
pnlMainDataSettings.setPaintRoutine(function(g)
{
	// Declare assistant variables.
	var mainDataSettingsCornersData = 5;
	var mainDataSettingsBgArea = [this.getLocalBounds(0)[0] + 5, this.getLocalBounds(0)[1] + 5, this.getLocalBounds(0)[2] - 5 * 2, this.getLocalBounds(0)[3] - 5 * 2];
	var mainDataSettingsShadowsRadius = 2;
	  	
	// Draw shadows.
	var mainDataSettingsShadowArea = Content.createPath();
	mainDataSettingsShadowArea.addRoundedRectangle(mainDataSettingsBgArea, mainDataSettingsCornersData);
	g.drawDropShadowFromPath(mainDataSettingsShadowArea, mainDataSettingsBgArea, Colours.withAlpha(0x000000, 0.25), mainDataSettingsShadowsRadius, [0, 0]);
	 	
	// Draw bg.
	g.setColour(Colours.withAlpha(0xCECECE, 0.50));
	g.fillRoundedRectangle(mainDataSettingsBgArea, mainDataSettingsCornersData);
});


////////////////////////////////////////////////////////////


				// Paint controls part \\


////////////////////////////////////////////////////////////


// Draw Close button.
btnMainSettingsHeaderCloseLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderCloseIconArea = [obj.area[0] + 4, obj.area[1] + 4, obj.area[2] - 8, obj.area[3] - 8];
	var mainSettingsHeaderClosePath = Content.createPath(); // Icon from Phosphoricons. Icon Name: x. Icon Settings: 32px, Regular, #000000.
	mainSettingsHeaderClosePath.loadFromData([110,109,117,151,68,68,38,105,209,67,108,117,151,68,68,38,105,209,67,108,208,178,68,68,172,162,209,67,108,180,204,68,68,220,222,209,67,108,14,229,68,68,142,29,210,67,108,206,251,68,68,156,94,210,67,108,232,16,69,68,220,161,210,67,108,76,36,69,68,34,231,
	210,67,108,240,53,69,68,66,46,211,67,108,198,69,69,68,16,119,211,67,108,198,83,69,68,90,193,211,67,108,230,95,69,68,242,12,212,67,108,30,106,69,68,170,89,212,67,108,104,114,69,68,78,167,212,67,108,192,120,69,68,174,245,212,67,108,31,125,69,68,150,68,
	213,67,108,132,127,69,68,212,147,213,67,108,238,127,69,68,56,227,213,67,108,92,126,69,68,140,50,214,67,108,206,122,69,68,158,129,214,67,108,72,117,69,68,62,208,214,67,108,205,109,69,68,54,30,215,67,108,98,100,69,68,84,107,215,67,108,11,89,69,68,108,183,
	215,67,108,210,75,69,68,70,2,216,67,108,190,60,69,68,184,75,216,67,108,218,43,69,68,142,147,216,67,108,46,25,69,68,160,217,216,67,108,202,4,69,68,188,29,217,67,108,183,238,68,68,186,95,217,67,108,6,215,68,68,108,159,217,67,108,196,189,68,68,172,220,217,
	67,108,3,163,68,68,82,23,218,67,108,211,134,68,68,56,79,218,67,108,70,105,68,68,60,132,218,67,108,112,74,68,68,60,182,218,67,108,100,42,68,68,22,229,218,67,108,55,9,68,68,172,16,219,67,108,253,230,67,68,228,56,219,67,108,204,195,67,68,162,93,219,67,108,
	189,159,67,68,208,126,219,67,108,228,122,67,68,90,156,219,67,108,90,85,67,68,42,182,219,67,108,56,47,67,68,50,204,219,67,108,148,8,67,68,100,222,219,67,108,136,225,66,68,178,236,219,67,108,45,186,66,68,22,247,219,67,108,156,146,66,68,134,253,219,67,108,
	239,106,66,68,0,0,220,67,108,63,67,66,68,130,254,219,67,108,165,27,66,68,12,249,219,67,108,58,244,65,68,164,239,219,67,108,25,205,65,68,76,226,219,67,108,89,166,65,68,18,209,219,67,108,20,128,65,68,252,187,219,67,108,98,90,65,68,26,163,219,67,108,91,
	53,65,68,122,134,219,67,108,23,17,65,68,50,102,219,67,108,174,237,64,68,82,66,219,67,108,52,203,64,68,246,26,219,67,108,194,169,64,68,50,240,218,67,108,108,137,64,68,36,194,218,67,108,72,106,64,68,234,144,218,67,108,104,76,64,68,164,92,218,67,108,146,
	52,64,68,234,46,218,67,108,146,52,64,68,234,46,218,67,108,0,128,38,68,200,195,166,67,108,109,203,12,68,234,46,218,67,108,109,203,12,68,234,46,218,67,108,170,174,12,68,162,101,218,67,108,146,144,12,68,104,153,218,67,108,56,113,12,68,28,202,218,67,108,
	177,80,12,68,158,247,218,67,108,18,47,12,68,208,33,219,67,108,110,12,12,68,154,72,219,67,108,222,232,11,68,224,107,219,67,108,120,196,11,68,140,139,219,67,108,83,159,11,68,140,167,219,67,108,134,121,11,68,204,191,219,67,108,43,83,11,68,60,212,219,67,
	108,89,44,11,68,208,228,219,67,108,41,5,11,68,128,241,219,67,108,181,221,10,68,62,250,219,67,108,22,182,10,68,8,255,219,67,108,100,142,10,68,220,255,219,67,108,186,102,10,68,184,252,219,67,108,48,63,10,68,158,245,219,67,108,225,23,10,68,144,234,219,67,
	108,229,240,9,68,154,219,219,67,108,85,202,9,68,196,200,219,67,108,74,164,9,68,22,178,219,67,108,221,126,9,68,164,151,219,67,108,36,90,9,68,126,121,219,67,108,56,54,9,68,180,87,219,67,108,48,19,9,68,94,50,219,67,108,34,241,8,68,148,9,219,67,108,35,208,
	8,68,110,221,218,67,108,74,176,8,68,12,174,218,67,108,170,145,8,68,136,123,218,67,108,87,116,8,68,6,70,218,67,108,99,88,8,68,166,13,218,67,108,225,61,8,68,142,210,217,67,108,226,36,8,68,226,148,217,67,108,117,13,8,68,202,84,217,67,108,170,247,7,68,110,
	18,217,67,108,142,227,7,68,250,205,216,67,108,47,209,7,68,154,135,216,67,108,151,192,7,68,122,63,216,67,108,211,177,7,68,200,245,215,67,108,234,164,7,68,180,170,215,67,108,230,153,7,68,110,94,215,67,108,206,144,7,68,38,17,215,67,108,166,137,7,68,16,195,
	214,67,108,117,132,7,68,90,116,214,67,108,61,129,7,68,56,37,214,67,108,0,128,7,68,222,213,213,67,108,191,128,7,68,124,134,213,67,108,122,131,7,68,72,55,213,67,108,46,136,7,68,116,232,212,67,108,218,142,7,68,48,154,212,67,108,119,151,7,68,176,76,212,67,
	108,2,162,7,68,38,0,212,67,108,115,174,7,68,194,180,211,67,108,195,188,7,68,180,106,211,67,108,232,204,7,68,44,34,211,67,108,215,222,7,68,88,219,210,67,108,134,242,7,68,104,150,210,67,108,232,7,8,68,130,83,210,67,108,238,30,8,68,216,18,210,67,108,139,
	55,8,68,142,212,209,67,108,175,81,8,68,206,152,209,67,108,139,104,8,68,38,105,209,67,108,139,104,8,68,38,105,209,67,108,28,30,34,68,0,0,158,67,108,139,104,8,68,180,45,85,67,108,139,104,8,68,180,45,85,67,108,47,77,8,68,168,186,84,67,108,76,51,8,68,72,
	66,84,67,108,242,26,8,68,226,196,83,67,108,49,4,8,68,198,66,83,67,108,24,239,7,68,70,188,82,67,108,179,219,7,68,186,49,82,67,108,16,202,7,68,122,163,81,67,108,58,186,7,68,225,17,81,67,108,58,172,7,68,76,125,80,67,108,26,160,7,68,26,230,79,67,108,226,
	149,7,68,172,76,79,67,108,151,141,7,68,99,177,78,67,108,64,135,7,68,164,20,78,67,108,225,130,7,68,211,118,77,67,108,123,128,7,68,84,216,76,67,108,18,128,7,68,142,57,76,67,108,164,129,7,68,229,154,75,67,108,50,133,7,68,192,252,74,67,108,184,138,7,68,130,
	95,74,67,108,51,146,7,68,146,195,73,67,108,158,155,7,68,83,41,73,67,108,244,166,7,68,39,145,72,67,108,46,180,7,68,112,251,71,67,108,66,195,7,68,142,104,71,67,108,38,212,7,68,222,216,70,67,108,209,230,7,68,188,76,70,67,108,55,251,7,68,132,196,69,67,108,
	73,17,8,68,138,64,69,67,108,251,40,8,68,36,193,68,67,108,60,66,8,68,164,70,68,67,108,254,92,8,68,88,209,67,67,108,46,121,8,68,138,97,67,67,108,186,150,8,68,131,247,66,67,108,144,181,8,68,134,147,66,67,108,156,213,8,68,210,53,66,67,108,202,246,8,68,166,
	222,65,67,108,4,25,9,68,54,142,65,67,108,52,60,9,68,186,68,65,67,108,68,96,9,68,92,2,65,67,108,29,133,9,68,74,199,64,67,108,167,170,9,68,168,147,64,67,108,202,208,9,68,152,103,64,67,108,110,247,9,68,55,67,64,67,108,122,30,10,68,154,38,64,67,108,212,69,
	10,68,212,17,64,67,108,101,109,10,68,244,4,64,67,108,18,149,10,68,1,0,64,67,108,195,188,10,68,254,2,64,67,108,93,228,10,68,232,13,64,67,108,199,11,11,68,187,32,64,67,108,233,50,11,68,104,59,64,67,108,169,89,11,68,224,93,64,67,108,238,127,11,68,12,136,
	64,67,108,160,165,11,68,209,185,64,67,108,167,202,11,68,15,243,64,67,108,235,238,11,68,162,51,65,67,108,84,18,12,68,96,123,65,67,108,205,52,12,68,28,202,65,67,108,63,86,12,68,163,31,66,67,108,149,118,12,68,190,123,66,67,108,186,149,12,68,50,222,66,67,
	108,154,179,12,68,194,70,67,67,108,109,203,12,68,44,162,67,67,108,109,203,12,68,44,162,67,67,108,0,128,38,68,56,60,149,67,108,146,52,64,68,44,162,67,67,108,146,52,64,68,44,162,67,67,108,86,81,64,68,188,52,67,67,108,110,111,64,68,48,205,66,67,108,199,
	142,64,68,201,107,66,67,108,78,175,64,68,198,16,66,67,108,238,208,64,68,96,188,65,67,108,145,243,64,68,206,110,65,67,108,33,23,65,68,66,40,65,67,108,136,59,65,68,232,232,64,67,108,172,96,65,68,234,176,64,67,108,121,134,65,68,106,128,64,67,108,212,172,
	65,68,136,87,64,67,108,166,211,65,68,94,54,64,67,108,214,250,65,68,3,29,64,67,108,74,34,66,68,132,11,64,67,108,234,73,66,68,239,1,64,67,108,156,113,66,68,72,0,64,67,108,70,153,66,68,146,6,64,67,108,207,192,66,68,198,20,64,67,108,30,232,66,68,223,42,64,
	67,108,26,15,67,68,204,72,64,67,108,170,53,67,68,122,110,64,67,108,182,91,67,68,210,155,64,67,108,35,129,67,68,183,208,64,67,108,220,165,67,68,6,13,65,67,108,200,201,67,68,153,80,65,67,108,208,236,67,68,69,155,65,67,108,222,14,68,68,218,236,65,67,108,
	220,47,68,68,36,69,66,67,108,182,79,68,68,234,163,66,67,108,86,110,68,68,240,8,67,67,108,169,139,68,68,244,115,67,67,108,156,167,68,68,180,228,67,67,108,30,194,68,68,230,90,68,67,108,30,219,68,68,62,214,68,67,108,138,242,68,68,111,86,69,67,108,86,8,69,
	68,37,219,69,67,108,114,28,69,68,12,100,70,67,108,209,46,69,68,205,240,70,67,108,104,63,69,68,12,129,71,67,108,44,78,69,68,112,20,72,67,108,21,91,69,68,151,170,72,67,108,25,102,69,68,35,67,73,67,108,50,111,69,68,178,221,73,67,108,89,118,69,68,225,121,
	74,67,108,138,123,69,68,76,23,75,67,108,195,126,69,68,142,181,75,67,108,0,128,69,68,68,84,76,67,108,64,127,69,68,4,243,76,67,108,134,124,69,68,109,145,77,67,108,210,119,69,68,22,47,78,67,108,38,113,69,68,158,203,78,67,108,136,104,69,68,157,102,79,67,
	108,254,93,69,68,178,255,79,67,108,140,81,69,68,122,150,80,67,108,61,67,69,68,149,42,81,67,108,24,51,69,68,164,187,81,67,108,40,33,69,68,75,73,82,67,108,122,13,69,68,47,211,82,67,108,24,248,68,68,247,88,83,67,108,18,225,68,68,78,218,83,67,108,117,200,
	68,68,226,86,84,67,108,81,174,68,68,97,206,84,67,108,117,151,68,68,180,45,85,67,108,117,151,68,68,180,45,85,67,108,228,225,42,68,0,0,158,67,99,101,0,0]);
	
	if (!obj.down)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(mainSettingsHeaderClosePath, mainSettingsHeaderCloseIconArea);
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(mainSettingsHeaderClosePath, mainSettingsHeaderCloseIconArea);
	}
	
	// On button pressed.
	if (obj.down)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(mainSettingsHeaderClosePath, mainSettingsHeaderCloseIconArea);
	}
});

// Draw About button.
btnMainSettingsHeaderAboutLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderAboutIconArea = [6.37, 3.56, 1.25, 6.88];
	var mainSettingsHeaderAboutPath = Content.createPath(); // Icon from Phosphoricons. Icon Name: x. Icon Settings: 32px, Regular, #000000.
	mainSettingsHeaderAboutPath.loadFromData([110,109,164,91,49,68,98,147,254,67,98,164,91,49,68,42,106,1,68,41,186,48,68,110,126,3,68,176,139,47,68,39,67,5,68,98,44,93,46,68,224,7,7,68,57,175,44,68,189,104,8,68,51,184,42,68,32,57,9,68,98,34,193,40,68,121,9,10,68,162,151,38,68,0,64,10,68,154,129,
	36,68,195,213,9,68,98,146,107,34,68,143,107,9,68,14,129,32,68,89,101,8,68,9,0,31,68,84,228,6,68,98,4,127,29,68,79,99,5,68,216,120,28,68,203,120,3,68,154,14,28,68,195,98,1,68,98,92,164,27,68,118,153,254,67,228,218,27,68,118,70,250,67,72,171,28,68,84,88,
	246,67,98,160,123,29,68,72,106,242,67,126,220,30,68,98,14,239,67,54,161,32,68,89,177,236,67,98,238,101,34,68,103,84,234,67,51,122,36,68,114,17,233,67,172,154,38,68,114,17,233,67,98,206,116,41,68,114,17,233,67,6,49,44,68,140,85,235,67,78,53,46,68,29,94,
	239,67,98,150,57,48,68,172,102,243,67,164,91,49,68,30,223,248,67,164,91,49,68,98,147,254,67,99,109,172,154,38,68,138,206,200,67,98,188,7,40,68,138,206,200,67,223,101,41,68,136,172,199,67,253,103,42,68,53,168,197,67,98,38,106,43,68,248,163,195,67,40,251,
	43,68,179,231,192,67,40,251,43,68,145,13,190,67,108,40,251,43,68,226,3,201,66,98,40,251,43,68,91,155,189,66,38,106,43,68,74,170,178,66,253,103,42,68,87,153,170,66,98,223,101,41,68,11,136,162,66,188,7,40,68,2,0,158,66,172,154,38,68,2,0,158,66,98,155,45,
	37,68,2,0,158,66,120,207,35,68,11,136,162,66,90,205,34,68,87,153,170,66,98,48,203,33,68,74,170,178,66,48,58,33,68,91,155,189,66,48,58,33,68,226,3,201,66,108,48,58,33,68,145,13,190,67,98,48,58,33,68,179,231,192,67,48,203,33,68,248,163,195,67,90,205,34,
	68,53,168,197,67,98,120,207,35,68,136,172,199,67,155,45,37,68,138,206,200,67,172,154,38,68,138,206,200,67,99,101,0,0]);
	
	if (!obj.down)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(mainSettingsHeaderAboutPath, mainSettingsHeaderAboutIconArea);
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(mainSettingsHeaderAboutPath, mainSettingsHeaderAboutIconArea);
	}
	
	// On button pressed.
	if (obj.down)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillEllipse(obj.area);
		
		// Draw button icon.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(mainSettingsHeaderAboutPath, mainSettingsHeaderAboutIconArea);
	}
});


// Draw Interface button.
btnMainSettingsHeaderInterfaceLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderInterfaceCornerData = 5;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderInterfaceCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Interface", obj.area, "centred");
	}

	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderInterfaceCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Interface", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderInterfaceCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Interface", obj.area, "centred");
	}
});


// Draw Engine button.
btnMainSettingsHeaderEngineLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderEngineCornerData = 5;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderEngineCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Engine", obj.area, "centred");
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderEngineCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Engine", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderEngineCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Engine", obj.area, "centred");
	}
});


// Draw Data button.
btnMainSettingsHeaderDataLaf.registerFunction("drawToggleButton", function(g, obj)
{
	// Declare assistant variables.
	var mainSettingsHeaderDataCornerData = 5;
	
	if (obj.value == false)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderDataCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Data", obj.area, "centred");
	}
	
	// On button hover.
	if (obj.over)
	{
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderDataCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Data", obj.area, "centred");
	}
	
	// On button pressed.
	if (obj.value == true)
	{
		
		// Draw button bg.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.50));
		g.fillRoundedRectangle(obj.area, mainSettingsHeaderDataCornerData);
		
		// Draw button text.
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawAlignedText("Data", obj.area, "centred");
	}
});


// Middle C customize.
knbSettingsInterfaceMiddleCLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Middle C", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawAlignedText("C" + Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12], "centred");
	// g.drawText("C" + obj.value, );
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);


	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Middle C", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("C" + Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Middle C", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("C" + Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	
	
});

// Soft pedal CC customize.
knbSettingsInterfaceSoftPedalCCLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Soft Pedal CC", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);

	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Soft Pedal CC", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Soft Pedal CC", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	
});


// Sostenuto pedal CC customize.
knbSettingsInterfaceSostenutoPedalCCLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Sostenuto Pedal CC", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);

	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Sostenuto Pedal CC", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Sostenuto Pedal CC", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	
});


// Sustain pedal CC customize.
knbSettingsInterfaceSustainPedalCCLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Sustain Pedal CC", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);

	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Sustain Pedal CC", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Sustain Pedal CC", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	
});


// Sustain pedal activate customize.
btnSettingsInterfaceSustainPedalActivateLaf.registerFunction("drawToggleButton", function(g, obj)
{
	
	if (obj.value == false)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Activate Continuous Sustain Pedal", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == false && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Activate Continuous Sustain Pedal", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Activate Continuous Sustain Pedal", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Activate Continuous Sustain Pedal", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
});


// Use OpenGL renderer customize.
btnSettingsInterfaceUseOpenGLRendererLaf.registerFunction("drawToggleButton", function(g, obj)
{
	if (obj.value == false)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Use OpenGL Renderer", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == false && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Use OpenGL Renderer", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Use OpenGL Renderer", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Use OpenGL Renderer", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
});


// Dynamic interface Scaling
btnSettingsInterfaceDynamicUIScalingLaf.registerFunction("drawToggleButton", function(g, obj)
{
	if (obj.value == false)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Dynamic interface scaling", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == false && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Dynamic interface scaling", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Dynamic interface scaling", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Dynamic interface scaling", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
});


// Default preload size customize.
knbSettingsEngineDefaultPreloadSizeLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Default preload size (samples)", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);

	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Default preload size (samples)", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Default preload size (samples)", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
		
	}
	
});


// Buffer size customize.
knbSettingsEngineBufferSizeLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Buffer size (samples)", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);

	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Buffer size (samples)", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Buffer size (samples)", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText(Engine.doubleToString(obj.value, 0), [3, 3 + 12 + 3, 173, 12]);
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
		
	}
	
});

// Delete duplicate voices (Release) customize.
btnSettingsEngineDeleteDuplicateVoicesRelLaf.registerFunction("drawToggleButton", function(g, obj)
{
	
	if (obj.value == false)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Release)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == false && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Release)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Release)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Release)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
});


// Delete duplicate voices (Mic) customize.
btnSettingsEngineDeleteDuplicateVoicesMicLaf.registerFunction("drawToggleButton", function(g, obj)
{
	
	if (obj.value == false)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Mic)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == false && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Mic)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Mic)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Delete duplicate voices (Mic)", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
});


// Unload samples with mixer channels customize.
btnSettingsEngineUnloadSamplesWidthMixerChannelsLaf.registerFunction("drawToggleButton", function(g, obj)
{
	
	if (obj.value == false)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Unload samples with mixer channels", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.00));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == false && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Unload samples with mixer channels", [22, 3, 175, 16]);
		
	}
	
	if (obj.value == true)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Unload samples with mixer channels", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
	if (obj.value == true && obj.over)
	{
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([22, 3, 175, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Unload samples with mixer channels", [22, 3, 175, 16]);
		
		// Draw checkbox.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 16, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.fillPath(checkIconPath, [7, 8, 8, 6]);
	}
	
});


// Set drive type customize.
knbSettingsEngineSetDriveTypeLaf.registerFunction("drawRotarySlider", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Select drive type (SSD, HDD)", [3, 3, 173, 12]);
	
	// Draw value title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	
	// Draw value text.
	switch (obj.value)
	{
		case 0:
		{
			g.drawText("SSD (fast)", [3, 3 + 12 + 3, 173, 12]);
		}
		
		case 1:
		{
			g.drawText("HDD (slow)", [3, 3 + 12 + 3, 173, 12]);
		}
	}
	
	
	// Draw slide.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([179, 3, 18, 27], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.fillPath(slideIconPath, [186, 11, 4, 11]);
	
	if (obj.clicked)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		g.drawText("Select drive type (SSD, HDD)", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.setFont("Rajdhani", 12);
		
		// Draw value text.
		switch (obj.value)
		{
			case 0:
			{
				g.drawText("SSD (fast)", [3, 3 + 12 + 3, 173, 12]);
			}
			
			case 1:
			{
				g.drawText("HDD (slow)", [3, 3 + 12 + 3, 173, 12]);
			}
		}
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	if (obj.hover)
	{
		
		// Draw background.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		g.drawText("Select drive type (SSD, HDD)", [3, 3, 173, 12]);
		
		// Draw value title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([3, 3 + 12 + 3, 173, 12], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.setFont("Rajdhani", 12);
		
		// Draw value text.
		switch (obj.value)
		{
			case 0:
			{
				g.drawText("SSD (fast)", [3, 3 + 12 + 3, 173, 12]);
			}
			
			case 1:
			{
				g.drawText("HDD (slow)", [3, 3 + 12 + 3, 173, 12]);
			}
		}
		
		// Draw slide.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20 / 2));
		g.fillRoundedRectangle([179, 3, 18, 27], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.50 / 2));
		g.fillPath(slideIconPath, [186, 11, 4, 11]);
	}
	
	
});


// Set samples folder customize.
btnSettingsEngineSetSamplesFolderLaf.registerFunction("drawToggleButton", function(g, obj)
{
	
	// Draw background.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle(obj.area, 5);
	
	// Draw settings title.
	g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
	g.fillRoundedRectangle([3, 3, 194, 16], 3);
	g.setColour(Colours.withAlpha(0x000000, 0.80));
	g.setFont("Rajdhani", 12);
	g.drawText("Select samples folder", [3, 3, 194, 16]);
	
	if (obj.over)
	{
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 194, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Select samples folder", [3, 3, 194, 16]);
	}
	
	if (obj.value)
	{
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle(obj.area, 5);
		
		// Draw settings title.
		g.setColour(Colours.withAlpha(0xFFFFFF, 0.20));
		g.fillRoundedRectangle([3, 3, 194, 16], 3);
		g.setColour(Colours.withAlpha(0x000000, 0.80));
		g.setFont("Rajdhani", 12);
		g.drawText("Select samples folder", [3, 3, 194, 16]);
	}
		

});


////////////////////////////////////////////////////////////


				// Logic controls part \\


////////////////////////////////////////////////////////////


// On Close button.
inline function onbtnMainSettingsHeaderCloseControl(component, value)
{
	
	// Close settings if value abs.
	if (value)
	{
		pnlMainSettingsPanel.fadeComponent(false, App.animationFadeTime);
		btnSettingsObject.setValue(0);
		userSettingsExporter();
	}
	
};
Content.getComponent("btnMainSettingsHeaderClose").setControlCallback(onbtnMainSettingsHeaderCloseControl);

// On About button.
inline function onbtnMainSettingsHeaderAboutControl(component, value)
{
	if (value)
	{
		pnlMainSettingsPanel.fadeComponent(false, App.animationFadeTime);
		btnSettingsObject.setValue(0.0);
		Controls.MainUI.set("enabled", false);
		Controls.pnlAbout.fadeComponent(true, App.animationFadeTime);
	}
};
Content.getComponent("btnMainSettingsHeaderAbout").setControlCallback(onbtnMainSettingsHeaderAboutControl);

// On Interface button.
inline function onbtnMainSettingsHeaderInterfaceControl(component, value)
{
	if (value)
	{
		
		// Set visible for our panels.
		local mainSettingsInterfaceSlaveComponents = [Content.getComponent("pnlMainEngineSettings"), Content.getComponent("pnlMainDataSettings")];
		for (i = 0; i < mainSettingsInterfaceSlaveComponents.length; i++)
		{
			mainSettingsInterfaceSlaveComponents[i].set("visible", false);
		}
		
		// Set settings for main panel.
		mainSettingsPanelHeight = 294 + 10;
		pnlMainSettingsPanel.set("height", mainSettingsPanelHeight);		
		
		// Set visible this panel.
		pnlMainInterfaceSettings.set("visible", true);
		pnlMainSettingsPanel.repaint();
		
	}
	else
	{
		return;
	}
	
	userSettingsExporter();
};
Content.getComponent("btnMainSettingsHeaderInterface").setControlCallback(onbtnMainSettingsHeaderInterfaceControl);

// On Engine button.
inline function onbtnMainSettingsHeaderEngineControl(component, value)
{

	if (value)
	{
		
		// Set visible for our panels.
		local mainSettingsEngineSlaveComponents = [Content.getComponent("pnlMainInterfaceSettings"), Content.getComponent("pnlMainDataSettings")];
		for (i = 0; i < mainSettingsEngineSlaveComponents.length; i++)
		{
			mainSettingsEngineSlaveComponents[i].set("visible", false);
		}
		
		// Set settings for main panel.
		mainSettingsPanelHeight = 218 + 10;
		pnlMainSettingsPanel.set("height", mainSettingsPanelHeight);
		
		// Set visible this panel.
		pnlMainEngineSettings.set("visible", true);
		pnlMainSettingsPanel.repaint();
		
	}
	else
	{
		return;
	}
	
	userSettingsExporter();
};
Content.getComponent("btnMainSettingsHeaderEngine").setControlCallback(onbtnMainSettingsHeaderEngineControl);

// On Data button.
inline function onbtnMainSettingsHeaderDataControl(component, value)
{
	if (value)
	{
		local mainSettingsDataSlaveComponents = [Content.getComponent("pnlMainInterfaceSettings"), Content.getComponent("pnlMainEngineSettings")];
		for (i = 0; i < mainSettingsDataSlaveComponents.length; i++)
		{
			mainSettingsDataSlaveComponents[i].set("visible", false);
		}
		
		// Set settings for main panel.
		mainSettingsPanelHeight = 126 + 10;
		pnlMainSettingsPanel.set("height", mainSettingsPanelHeight);
		
		// Set visible this panel.
		pnlMainDataSettings.set("visible", true);
		pnlMainSettingsPanel.repaint();
	}
	else
	{
		return;
	}
	
	userSettingsExporter();
};
Content.getComponent("btnMainSettingsHeaderData").setControlCallback(onbtnMainSettingsHeaderDataControl);


////////////////////////////////////////////////////////////


				// Settings part \\


////////////////////////////////////////////////////////////


// Miidle C setting.
inline function onknbSettingsInterfaceMiddleCControl(component, value)
{
	octCenter = knbSettingsInterfaceMiddleC.getValue() - 3;
	fltKeyboard.sendRepaintMessage();
	userSettingsExporter();
		
};
Content.getComponent("knbSettingsInterfaceMiddleC").setControlCallback(onknbSettingsInterfaceMiddleCControl);

// Soft Pedal CC setting.
inline function onknbSettingsInterfaceSoftPedalCCControl(component, value)
{
	userSettingsExporter();
};
Content.getComponent("knbSettingsInterfaceSoftPedalCC").setControlCallback(onknbSettingsInterfaceSoftPedalCCControl);

// Sost Pedal CC seting.
inline function onknbSettingsInterfaceSostenutoPedalCCControl(component, value)
{
	userSettingsExporter();
};
Content.getComponent("knbSettingsInterfaceSostenutoPedalCC").setControlCallback(onknbSettingsInterfaceSostenutoPedalCCControl);

// Sus Pedal CC setting.
inline function onknbSettingsInterfaceSustainPedalCCControl(component, value)
{
	userSettingsExporter();
};
Content.getComponent("knbSettingsInterfaceSustainPedalCC").setControlCallback(onknbSettingsInterfaceSustainPedalCCControl);

// Use OpenGL Renderer.
inline function onbtnSettingsInterfaceUseOpenGLRendererControl(component, value)
{
	Settings.setEnableOpenGL(btnSettingsInterfaceUseOpenGLRenderer.getValue());
	userSettingsExporter();
};
Content.getComponent("btnSettingsInterfaceUseOpenGLRenderer").setControlCallback(onbtnSettingsInterfaceUseOpenGLRendererControl);

// Dynamic interface scaling.
inline function onbtnSettingsInterfaceDynamicUIScalingControl(component, value)
{
	
	// Now this settings only apply visibility for UI elements, later i planned to add future for this settings: Move other header controls.
	if (btnSettingsInterfaceDynamicUIScaling.getValue() == 1)
	{
		
		// Hide static zoom control.
		cmbResize.set("visible", false);
		
		// Show dynamic zoom control.
		ZoomPanel.set("visible", true);
		
	}
	else
	{
	
		// Hide dynamic zoom control.
		ZoomPanel.set("visible", false);
		
		// Show static zoom control.
		cmbResize.set("visible", true);
		Settings.setZoomLevel(1.50);
		cmbResize.setValue(5);
		
	}
	
	userSettingsExporter();
		
};

Content.getComponent("btnSettingsInterfaceDynamicUIScaling").setControlCallback(onbtnSettingsInterfaceDynamicUIScalingControl);

// Set default preload size (samples).
inline function onknbSettingsEngineDefaultPreloadSizeControl(component, value)
{
	
	// Setings a default preload size.
	for (i = 0; i < 13; i++)
	{
		App.MicSamples[i].setAttribute(4, knbSettingsEngineDefaultPreloadSize.getValue());
	}
	//Synth.getChildSynth("ReleaseSamples").setAttribute(4, knbSettingsEngineDefaultPreloadSize.getValue());
	
	userSettingsExporter();
	
};
Content.getComponent("knbSettingsEngineDefaultPreloadSize").setControlCallback(onknbSettingsEngineDefaultPreloadSizeControl);

// Set default buffer size (samples).
inline function onknbSettingsEngineBufferSizeControl(component, value)
{
	// Setings a default preload size.
	for (i = 0; i < 13; i++)
	{
		App.MicSamples[i].setAttribute(5, knbSettingsEngineBufferSize.getValue());
	}
	//Synth.getChildSynth("ReleaseSamples").setAttribute(5, knbSettingsEngineBufferSize.getValue());
	
	userSettingsExporter();
	
};
Content.getComponent("knbSettingsEngineBufferSize").setControlCallback(onknbSettingsEngineBufferSizeControl);

// Delete duplicate voices (Release).
inline function onbtnSettingsEngineDeleteDuplicateVoicesRelControl(component, value)
{
	
	if (btnSettingsEngineDeleteDuplicateVoicesRel.getValue() == 1)
	{
		//Synth.getChildSynth("ReleaseSamples").setAttribute(8, 1.00);
	}
	else
	{
		//Synth.getChildSynth("ReleaseSamples").setAttribute(8, 2.00);
	}
	
	userSettingsExporter();
	
};
Content.getComponent("btnSettingsEngineDeleteDuplicateVoicesRel").setControlCallback(onbtnSettingsEngineDeleteDuplicateVoicesRelControl);

// Delete duplicate voices (Mic).
inline function onbtnSettingsEngineDeleteDuplicateVoicesMicControl(component, value)
{
	
	if (btnSettingsEngineDeleteDuplicateVoicesMic.getValue() == 1)
	{
	
		for (i = 0; i < 13; i++)
		{
			App.MicSamples[i].setAttribute(8, 1.00);
		}

	}
	else
	{
	
		for (i = 0; i < 13; i++)
		{
			App.MicSamples[i].setAttribute(8, 2.00);
		}
		
	}
	
	userSettingsExporter();
	
};

Content.getComponent("btnSettingsEngineDeleteDuplicateVoicesMic").setControlCallback(onbtnSettingsEngineDeleteDuplicateVoicesMicControl);

// Unload Samples With Mixer Channels.
inline function onbtnSettingsEngineUnloadSamplesWidthMixerChannelsControl(component, value)
{
	userSettingsExporter();
};

Content.getComponent("btnSettingsEngineUnloadSamplesWidthMixerChannels").setControlCallback(onbtnSettingsEngineUnloadSamplesWidthMixerChannelsControl);

// Select drive type.
inline function onknbSettingsEngineSetDriveTypeControl(component, value)
{
	Settings.setDiskMode(knbSettingsEngineSetDriveType.getValue());	
	
	userSettingsExporter();
};
Content.getComponent("knbSettingsEngineSetDriveType").setControlCallback(onknbSettingsEngineSetDriveTypeControl);

// Select samples folder.
inline function onbtnSettingsEngineSetSamplesFolderControl(component, value)
{
	
	// Browse for sample path.
	if (value)
	{
		
		FileSystem.browseForDirectory(FileSystem.Documents, function(SamplesfolderPath)
		{
			Settings.setSampleFolder(SamplesfolderPath);
			Engine.reloadAllSamples();
			
		});
		
	}
	
};
Content.getComponent("btnSettingsEngineSetSamplesFolder").setControlCallback(onbtnSettingsEngineSetSamplesFolderControl);

// Set parameters.
function settingsLoader()
{
	
	// Load settings file.
	PluginSettings = Engine.loadFromJSON(SettingsPath);
	
	// Set impossible to save.
	SettingsState = 0;
	
	// Middle C set value.
	knbSettingsInterfaceMiddleC.setValue(PluginSettings.MiddleCdefaultValue);
	onknbSettingsInterfaceMiddleCControl(component, value);
	
	// Soft Pedal CC set value.
	knbSettingsInterfaceSoftPedalCC.setValue(PluginSettings.SoftPedalCCdefaultValue);
	
	// Sost Pedal CC set value.
	knbSettingsInterfaceSostenutoPedalCC.setValue(PluginSettings.SostenutoPedalCCdefaultValue);
	
	// Sus Pedal CC set value.
	knbSettingsInterfaceSustainPedalCC.setValue(PluginSettings.SustainPedalCCdefaultValue);
	
	// Activate Sus Pedal set value.
	btnSettingsInterfaceSustainPedalActivate.setValue(PluginSettings.ActivateSustainPedaldefaultValue);
	
	// Use OpenGL set value.
	btnSettingsInterfaceUseOpenGLRenderer.setValue(PluginSettings.UseOpenGLdefaultValue);
	onbtnSettingsInterfaceUseOpenGLRendererControl(component, value);
	
	// Dynamic UI Scaling set value.
	btnSettingsInterfaceDynamicUIScaling.setValue(PluginSettings.DynammicUIScalingdefaultValue);
	onbtnSettingsInterfaceDynamicUIScalingControl(component, value);
	
	// Default Preload Size set value.
	knbSettingsEngineDefaultPreloadSize.setValue(PluginSettings.PreloadSizedefaultValue);
	onknbSettingsEngineDefaultPreloadSizeControl(component, value);
	
	// Buffer Size set value.
	knbSettingsEngineBufferSize.setValue(PluginSettings.BufferSizedefaultValue);
	onknbSettingsEngineBufferSizeControl(component, value);
	
	// Delete Duplicate Voices (Releases) set value.
	btnSettingsEngineDeleteDuplicateVoicesRel.setValue(PluginSettings.DeleteDupVoicesRTdefaultValue);
	onbtnSettingsEngineDeleteDuplicateVoicesRelControl(component, value);
	
	// Delete Duplicate Voices (Mic) set value.
	btnSettingsEngineDeleteDuplicateVoicesMic.setValue(PluginSettings.DeleteDupVoicesMicdefaultValue);
	onbtnSettingsEngineDeleteDuplicateVoicesMicControl(component, value);
	
	// Unload Samples With Mixer Channels set value.
	btnSettingsEngineUnloadSamplesWidthMixerChannels.setValue(PluginSettings.UnloadSamplesWithMixerChannelsdefaultValue);
	
	// Select Drive Type set value.
	knbSettingsEngineSetDriveType.setValue(PluginSettings.SetDriveTypedefaultValue);
	onknbSettingsEngineSetDriveTypeControl(component, value);
	
	// Revert save future again.
	SettingsState = 1;
}

/* EXAMPLE

### SAVE ###

reg setting1 = ["### SETTINGS1 ###",
{

"set1": 123,
"set2": 321,
"set3": 000

}];
		
reg setting2 = ["### SETTINGS2 ###", {

"setA": 1,
"setB": 2,
"setC": 3

}];
				
reg PluginSettings = [setting1, setting2];

const var PluginSettingsPath = "../PluginSettings.json";		
				
// Console.print(trace(PluginSettings));

Engine.dumpAsJSON(PluginSettings, PluginSettingsPath);

### LOAD ###

PluginSettings = Engine.loadFromJSON(PluginSettingsPath);

Control.setValue(PluginSettings.set1);

*/



/* EXAMPLE FROM FORUM.

reg myJSONObj = Engine.loadFromJSON("..//MySettings.js") ;
if(myJSONObj == "")
{
    myJSONObj = {
             "setting1": 1,
              "setting2": "Hello",
              "setting3":27 
               };
     Engine.dumpAsJSON(myJSONObj , "..//MySettings.js");
};

inline function onSETTING1Control(component, value)
{
    Panel1.showControl(value);
    myJSONObj.setting1 = value;
    Engine.dumpAsJSON(myJSONObj, "..//MySettings.js");
    
};


*/
				



