// Init.
const var ZoomPanel = Content.addPanel("pnlZoom", 0, 0);
ZoomPanel.set("width", 10);
ZoomPanel.set("height", ZoomPanel.get("width"));
ZoomPanel.set("x", Content.getInterfaceSize()[0] - ZoomPanel.get("width"));
ZoomPanel.set("y", Content.getInterfaceSize()[1] - ZoomPanel.get("height"));
ZoomPanel.set("allowCallbacks", "Clicks, Hover & Dragging");
ZoomPanel.set("visible", false);
const var MIN_ZOOM = 0.50;
const var MAX_ZOOM = 4.0;
const var ZOOM_STEP = 0.010;


const var draggerData = [110,109,0,128,7,68,209,69,75,67,108,0,128,7,68,93,116,135,67,98,0,128,7,68,13,243,136,67,2,204,7,68,14,98,138,67,79,83,8,68,169,112,139,67,98,156,218,8,68,63,127,140,67,29,146,9,68,70,23,141,67,116,81,10,68,70,23,141,67,98,204,16,11,68,70,23,141,67,77,
	200,11,68,63,127,140,67,154,79,12,68,169,112,139,67,98,230,214,12,68,14,98,138,67,233,34,13,68,13,243,136,67,233,34,13,68,93,116,135,67,108,233,34,13,68,118,123,102,67,108,169,222,30,68,10,183,150,67,98,9,102,31,68,202,197,151,67,165,29,32,68,245,93,
	152,67,23,221,32,68,245,93,152,67,98,137,156,33,68,245,93,152,67,38,84,34,68,202,197,151,67,133,219,34,68,10,183,150,67,98,229,98,35,68,75,168,149,67,250,174,35,68,18,57,148,67,250,174,35,68,46,186,146,67,98,250,174,35,68,74,59,145,67,229,98,35,68,18,
	204,143,67,133,219,34,68,82,189,142,67,108,222,30,17,68,163,139,86,67,108,46,58,27,68,163,139,86,67,98,135,249,27,68,163,139,86,67,7,177,28,68,150,91,85,67,84,56,29,68,105,62,83,67,98,160,191,29,68,52,33,81,67,163,11,30,68,50,67,78,67,163,11,30,68,209,
	69,75,67,98,163,11,30,68,116,72,72,67,160,191,29,68,111,106,69,67,84,56,29,68,60,77,67,67,98,7,177,28,68,11,48,65,67,135,249,27,68,0,0,64,67,46,58,27,68,0,0,64,67,108,116,81,10,68,0,0,64,67,98,29,146,9,68,0,0,64,67,156,218,8,68,11,48,65,67,79,83,8,68,
	60,77,67,67,98,2,204,7,68,111,106,69,67,0,128,7,68,116,72,72,67,0,128,7,68,209,69,75,67,99,109,86,33,46,68,246,72,165,67,108,23,221,63,68,87,194,200,67,108,23,221,63,68,163,139,180,67,98,23,221,63,68,250,12,179,67,34,41,64,68,230,157,177,67,104,176,64,
	68,91,143,176,67,98,174,55,65,68,207,128,175,67,55,239,65,68,186,232,174,67,140,174,66,68,186,232,174,67,98,224,109,67,68,186,232,174,67,106,37,68,68,207,128,175,67,176,172,68,68,91,143,176,67,98,245,51,69,68,230,157,177,67,0,128,69,68,250,12,179,67,
	0,128,69,68,163,139,180,67,108,0,128,69,68,23,93,214,67,98,0,128,69,68,192,219,215,67,245,51,69,68,212,74,217,67,176,172,68,68,95,89,218,67,98,106,37,68,68,234,103,219,67,224,109,67,68,0,0,220,67,140,174,66,68,0,0,220,67,108,210,197,49,68,0,0,220,67,
	98,125,6,49,68,0,0,220,67,243,78,48,68,234,103,219,67,174,199,47,68,95,89,218,67,98,104,64,47,68,212,74,217,67,93,244,46,68,192,219,215,67,93,244,46,68,23,93,214,67,98,93,244,46,68,110,222,212,67,104,64,47,68,91,111,211,67,174,199,47,68,207,96,210,67,
	98,243,78,48,68,68,82,209,67,125,6,49,68,46,186,208,67,210,197,49,68,46,186,208,67,108,44,225,59,68,46,186,208,67,108,123,36,42,68,173,66,173,67,98,34,157,41,68,252,51,172,67,6,81,41,68,196,196,170,67,6,81,41,68,210,69,169,67,98,6,81,41,68,222,198,167,
	67,34,157,41,68,166,87,166,67,123,36,42,68,246,72,165,67,98,211,171,42,68,69,58,164,67,111,99,43,68,11,162,163,67,233,34,44,68,11,162,163,67,98,98,226,44,68,11,162,163,67,254,153,45,68,69,58,164,67,86,33,46,68,246,72,165,67,99,101,0,0];
	
const var draggerPath = Content.createPath();
	
draggerPath.loadFromData(draggerData);

ZoomPanel.setPaintRoutine(function(g)
{
	g.setColour(Colours.withAlpha(Colours.white, (this.data.hover && this.data.allowDrag) ? 0.8 : 0.2));
	g.fillPath(draggerPath, this.getLocalBounds(0));
});

inline function allowZoom(panel, on)
{
	panel.data.allowDrag = on;
	panel.setMouseCursor(on ?"BottomRightCornerResizeCursor" : "NormalCursor", Colours.white, [0, 0]);
	panel.repaint();
}

allowZoom(ZoomPanel, true);

ZoomPanel.setMouseCallback(function(event)
{
	this.data.hover = event.hover;
	
	if(event.clicked)
	{
		this.data.zoomStart = Settings.getZoomLevel();
	}
	if(event.mouseUp)
	{
		return;
	}

	if(event.drag)
	{
		if(!this.data.allowDrag)
			return;

		var diagonal = Math.sqrt(Content.getInterfaceSize()[0] * Content.getInterfaceSize()[0] + Content.getInterfaceSize()[1] * Content.getInterfaceSize()[0]);
		var currentZoom = Settings.getZoomLevel();
		var dragPixel = 0;
		
		if(event.dragX > event.dragY)
			dragPixel = (event.dragX * currentZoom) / Content.getInterfaceSize()[0];
		else
			dragPixel = (event.dragY * currentZoom) / Content.getInterfaceSize()[1];
		
		
		var maxScaleFactor = Content.getScreenBounds(false)[3] / Content.getInterfaceSize()[1];
		var diagonalDrag = this.data.zoomStart + dragPixel;
		
		diagonalDrag += (ZOOM_STEP / 2);
		
		diagonalDrag = Math.min(diagonalDrag, maxScaleFactor);
		
		diagonalDrag -= Math.fmod(diagonalDrag, ZOOM_STEP);
		diagonalDrag = Math.range(diagonalDrag, MIN_ZOOM, MAX_ZOOM);
		
		var zoomToUse = diagonalDrag;
		if (currentZoom != zoomToUse)
			Settings.setZoomLevel(zoomToUse);
	}
	
	this.repaint();
});

