// Init.
namespace VelHisto
{
    // Declare histogram panel.
    const var pnlVelocityHistogram = Content.addPanel("pnlVelocityHistogram", 180, 0);
    pnlVelocityHistogram.set("width", 128 + 10);
    pnlVelocityHistogram.set("height", 35);
    
    // Ring buffer for contain velocity values.
    reg velocityBuffer = [];
    reg bufferSize = 128;
    //var velocity;
    
    // Max value for each velocity.
    reg maxValues = [];
    
    // Init max values buffer.
    for (i = 0; i < bufferSize; i++) 
    {
	
        velocityBuffer[i] = 0;
        
        // Make start end bars same background shape.
        if (i < 5)
        {
            maxValues[i] = 10 + i * (i / 2);
        }
        else if (i >= 123)
        {
            maxValues[i] = 20 - 10 - (i - 128);
        }
        else
        {
            maxValues[i] = 20;
        }
        
    }
    
    // Add velocity into buffer function.
    inline function addVelocity(velocity)
    {
        local index = velocity - 1;
        index = Math.max(0, Math.min(127, index));
        
        velocityBuffer[index] = Math.min(maxValues[index], velocityBuffer[index] + 7); // +5 it's initially power.
        pnlVelocityHistogram.repaint();
    }
    
    // Fade function.
    inline function fadeValues()
    {
        local needsRepaint = false;
        
        for (i = 0; i < bufferSize; i++) 
        {
            if (velocityBuffer[i] > 0) 
            {
                velocityBuffer[i] = Math.max(0, velocityBuffer[i] - 0.010 * (velocityBuffer[i] + 1));
                needsRepaint = true;
            }
        }
        
        if (needsRepaint)
        {
            pnlVelocityHistogram.repaint();
        }
    }
    
    inline function getVelocityData()
    {
        return velocityBuffer;
    }
}

namespace PanelPainting
{
    VelHisto.pnlVelocityHistogram.setPaintRoutine(function(g)
    {
	
		// Declare assistant variables.
        var velocityData = VelHisto.getVelocityData();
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

namespace FadeTimer
{
    const var FadeTime = Engine.createTimerObject();
    
    FadeTime.setTimerCallback(function()
    {
        VelHisto.fadeValues();
    });
    FadeTime.startTimer(11);
}

inline function sendData()
{
	
	// Send data for velocity histogram.
    local velocity = Message.getVelocity();
    VelHisto.addVelocity(velocity);
}
 