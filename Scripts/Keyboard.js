/*

	Author: It_Used, ustk
	Date: 19.08.25 | 03:26
	Copyright:(c)2025, Vienna Symphonic Library
	KeyWidth: 14.0

*/

// Change both-key spacing (white).
reg KeySpacing = 1.20;

// Change octave-mark visible.
reg ShowOctaveMark = 1;

// Change inactive keys zone (type first active key).
reg inHiKey = 108;

reg inLoKey = 21;

// Change middle C number.
reg octCenter = 1; // C3: 0. C4: 1. C5: 2.

// Octaves array.
const var Octaves = []; // "-2", "-1", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"
const startOct = -2;
for (i = 0; i < 14; i++)
{
	Octaves.push(startOct + i);
}

// Key for octave center (add +-12 to change).
const var keyCenter = 60;

// Declare keyboard.
const var pnlKeyboardBG = Content.addPanel("pnlKeyboardBG", 0, 455);
pnlKeyboardBG.set("width", 800);
pnlKeyboardBG.set("height", 70);
pnlKeyboardBG.set("itemColour", Colours.black);
pnlKeyboardBG.set("itemColour2", Colours.black);
const var fltKeyboard = Content.addFloatingTile("fltKeyboard", 1, 0);
Content.setPropertiesFromJSON("fltKeyboard", {
"type": "ScriptFloatingTile",
"id": "fltKeyboard",
"width": 798.0,
"height": 70.0,
"ContentType": "Keyboard",
"Data": "{\n  \"KeyWidth\": 14.0,\n  \"DisplayOctaveNumber\": false,\n  \"LowKey\": 12,\n  \"HiKey\": 108,\n  \"CustomGraphics\": false,\n  \"DefaultAppearance\": false,\n  \"BlackKeyRatio\": 0.6,\n  \"ToggleMode\": false,\n  \"MidiChannel\": 1,\n  \"UseVectorGraphics\": true,\n  \"UseFlatStyle\": false,\n  \"MPEKeyboard\": false,\n  \"MPEStartChannel\": 2,\n  \"MPEEndChannel\": 16\n}",
"FontSize": 0.0,
"parentComponent": "pnlKeyboardBG"});

// Create LookAndFeel.
const keyboardLaf = Content.createLocalLookAndFeel();
fltKeyboard.setLocalLookAndFeel(keyboardLaf);

keyboardLaf.registerFunction("drawKeyboardBackground", function(g, obj)
{
    // Draw background.
    g.fillAll(Colours.black);
});

// Draw white note via LAF.
keyboardLaf.registerFunction("drawWhiteNote", function(g, obj)
{	
    var mark_proportion = 0.65;
    var font_proportion = 12.0 / 12.0;
    var text_y_proportion = -0.02;
    
    var mark_width = obj.area[2] * mark_proportion;
    var mark_height = mark_width;
    var font_size = mark_width * font_proportion;
    var text_y_offset = mark_width * text_y_proportion;
    var font = "Source Sans Pro";

    if (!obj.down)
    {
        // Up key.
        
        // Bottom bounds.
        g.setColour(Colours.withAlpha(0x9E9E9E, 100));
        g.fillRect([obj.area[0], obj.area[1] + 5, obj.area[2] - KeySpacing, obj.area[3] - 7]);
        
        // Key body.
        g.setColour(Colours.withAlpha(0xBABABA, 100));
        g.fillRoundedRectangle([obj.area[0], obj.area[1] + 2, obj.area[2] - KeySpacing, obj.area[3] - 9], 2);
        
        if (ShowOctaveMark && obj.noteNumber % 12 == 0)
        {
            var is_center = (keyCenter == obj.noteNumber);
            var bg_color = is_center ? Colours.withAlpha(0xB26776, 100) : Colours.withAlpha(0x6B6B6B, 100);
            
            var mark_x = obj.area[0] + (obj.area[2] - mark_width - KeySpacing) / 2;
            var mark_y = obj.area[1] + obj.area[3] - 17;
            
            g.setColour(bg_color);
            g.fillEllipse([mark_x, mark_y, mark_width, mark_height]);
            
            g.setFont(font, font_size);
            g.setColour(Colours.withAlpha(0xBABABA, 100));
            g.drawAlignedText(Octaves[Math.floor(obj.noteNumber / 12) + octCenter], [mark_x, mark_y + text_y_offset, mark_width, mark_height], "centred");
        }
    }
    else
    {
        // Down key.
        
        // Top bounds.
        g.setColour(Colours.withAlpha(0x666666, 100));
        g.fillRoundedRectangle([obj.area[0], obj.area[1] + 2, obj.area[2] - KeySpacing, obj.area[3] - 15], 2);
    
        // Key body gradient.
        g.setGradientFill([Colours.withAlpha(0xD9D9D9, 100), obj.area[0], obj.area[1] + 5, Colours.withAlpha(0x737373, 100), obj.area[0], obj.area[1] + 90]);
        g.fillRoundedRectangle([obj.area[0], obj.area[1] + 3, obj.area[2] - KeySpacing, obj.area[3] - 4], 2);
        
        if (ShowOctaveMark && obj.noteNumber % 12 == 0)
        {
            var is_center = (keyCenter == obj.noteNumber);
            var bg_color = is_center ? Colours.withAlpha(0xB26776, 100) : Colours.withAlpha(0x575757, 100);
            
            var mark_x = obj.area[0] + (obj.area[2] - mark_width - KeySpacing) / 2;
            var mark_y = obj.area[1] + obj.area[3] - 11.5;
            
            g.setColour(bg_color);
            g.fillEllipse([mark_x, mark_y, mark_width, mark_height]);
            
            g.setFont(font, font_size);
            g.setColour(Colours.withAlpha(0xBABABA, 100));
            g.drawAlignedText(Octaves[Math.floor(obj.noteNumber / 12) + octCenter], [mark_x, mark_y + text_y_offset, mark_width, mark_height], "centred");
        }
    }
    
	setInactiveKeys();

});


// Draw black note via LAF.
keyboardLaf.registerFunction("drawBlackNote", function (g, obj)
{
    if (!obj.down)
    {
        // Up key.
        
        // Background.
        g.setColour(Colours.black);
        g.fillRoundedRectangle(obj.area, {CornerSize: 2, Rounded: [0, 0, 1, 1]});
        
        // Top gradient.
        g.setGradientFill([Colours.withAlpha(0x4C4C4C, 100), obj.area[0], obj.area[1] + 2, Colours.withAlpha(0x323232, 100), obj.area[0], obj.area[1] + 53]);
        g.fillRoundedRectangle([obj.area[0] + 1, obj.area[1] + 1, obj.area[2] - 2, obj.area[3] - 7], 2);
        
        // Bottom gradient.
        g.setGradientFill([Colours.withAlpha(0x252525, 100), obj.area[0], obj.area[3] - 5, Colours.withAlpha(0x0D0D0D, 100), obj.area[0], obj.area[3]]);
        g.fillRoundedRectangle([obj.area[0] + 1, obj.area[3] - 5, obj.area[2] - 2, 5], {CornerSize: 2, Rounded: [1, 1, 1, 1]});
    }
    else
    {
        // Down key.
        
        // Background.
        g.setColour(Colours.black);
        g.fillRoundedRectangle(obj.area, {CornerSize: 2, Rounded: [0, 0, 1, 1]});
        
        // Top gradient.
        g.setGradientFill([Colours.withAlpha(0x3E3E3E, 100), obj.area[0], obj.area[1] + 2, Colours.withAlpha(0x262626, 100), obj.area[0], obj.area[1] + 52]);
        g.fillRoundedRectangle([obj.area[0] + 1, obj.area[1] + 2, obj.area[2] - 2, obj.area[3] - 3.5], 2);
    }
    
    setInactiveKeys();
    
});


inline function setInactiveKeys()
{
	// Draw inactive keys by condition.
	if (obj.noteNumber < inLoKey)
    {
    	g.beginLayer(true);
    	g.setColour(Colours.withAlpha(0x000000, 0.25));
    	g.fillRoundedRectangle(obj.area, 2);
    	g.endLayer();
    }
    else if (obj.noteNumber > inHiKey)
    {
    	g.beginLayer(true);
    	g.setColour(Colours.withAlpha(0x000000, 0.25));
    	g.fillRoundedRectangle(obj.area, 2);
    	g.endLayer();
    }
}


