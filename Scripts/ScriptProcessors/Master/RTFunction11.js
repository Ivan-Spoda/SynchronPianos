Content.setWidth(750);
Content.setHeight(175);

reg legatoChord = false;
reg lastTime;
reg lastNote = 0;

const CHORD_THRESHOLD = 25;
const noteIds = Engine.createMidiList();
const velocityValues = Engine.createMidiList();
const times = [];

const btnMute = Content.addButton("Mute", 0, 10);

const btnLegato = Content.addButton("Legato", 150, 10);

const btnAttenuate = Content.addButton("Attenuate", 300, 10);

const knbTime = Content.addKnob("Time", 450, 0);
knbTime.setRange(0, 60, 0.1);

const tblTime = Content.addTable("tblTime", 140, 0);
tblTime.setPosition(0, 60, 250, 100);

const knbLength = Content.addKnob("Length", 600, 0);
knbLength.set("mode", "Time");
knbLength.set("min", 50);

inline function playReleaseNote(noteNumber, velocity)
{
	local c = Message.getCoarseDetune();
	local f = Message.getFineDetune();

    noteIds.setValue(noteNumber, Synth.playNote(noteNumber + Message.getTransposeAmount(), velocity));
    Synth.addPitchFade(noteIds.getValue(noteNumber), 0, c, f);
    Synth.addVolumeFade(noteIds.getValue(noteNumber), 0, Message.getGain());
    
    if (btnAttenuate.getValue())
    {
        local delay = Math.min(((Engine.getUptime() - times[noteNumber]) / knbTime.getValue()), 1.0);
        local attenuation = tblTime.getTableValue(delay) * 30;
        Synth.addVolumeFade(noteIds.getValue(noteNumber), 0, -attenuation);
    }

    Synth.noteOffDelayedByEventId(noteIds.getValue(noteNumber), Engine.getSamplesForMilliSeconds(knbLength.getValue()));
	noteIds.clear();
	velocityValues.clear();

}
function onNoteOn()
{
	if (!btnMute.getValue())
	{
		Message.ignoreEvent(true);
		local n = Message.getNoteNumber();
		local v = Message.getVelocity();
		local t = Engine.getUptime();
		velocityValues.setValue(n, v);
		times[n] = t;
		legatoChord = false;

		if (btnLegato.getValue() && ((t - lastTime) * 1000 < CHORD_THRESHOLD))
		{
	        legatoChord = true;
		}

	    lastNote = n;
	    lastTime = t;
	}
}
function onNoteOff()
{
	if (!btnMute.getValue() && velocityValues.getValue(Message.getNoteNumber()) > 0 && !Synth.isSustainPedalDown())
	{
		Message.ignoreEvent(true);

		if (btnLegato.getValue() == 0 || legatoChord == true || (btnLegato.getValue() && !Synth.getNumPressedKeys()) && Engine.getNumVoices() > 0)
		{
		    playReleaseNote(Message.getNoteNumber(), velocityValues.getValue(Message.getNoteNumber()));
		}
	}
}

function onController()
{
    if (Message.getControllerNumber() == 64 && !Synth.isSustainPedalDown() && Synth.getNumPressedKeys() == 0 && Engine.getNumVoices() > 0)
    {
		if (velocityValues.getValue(lastNote) > 0 && velocityValues.getValue(lastNote) < 128)
		{
        	playReleaseNote(lastNote, velocityValues.getValue(lastNote));
		}
    }
}
function onTimer()
{
	
}
 function onControl(number, value)
{
	switch (number)
	{
		case btnMute:
		{
			velocityValues.clear();
			times.clear();
			break;
		}

		case btnAttenuate:
		{
			knbTime.set("visible", value);
			tblTime.set("visible", value);
			break;
		}
	}
}
