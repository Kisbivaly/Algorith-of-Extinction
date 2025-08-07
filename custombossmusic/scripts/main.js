const lib = require("alib");

Events.on(WaveEvent, event => {
    // loads example.mp3
    Vars.ui.hudfrag.showToast("Algorithm of Extinction - Kuroi Riquid");
    const mySound = lib.loadSound("Algorithm_of_Extinction");
    // engine will spawn this sound at this location (X,Y)
    mySound.at(1, 1);
})