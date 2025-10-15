const chickenCtx = new AudioContext();

const osc1 = new OscillatorNode(chickenCtx, {
  frequency: 261.63,
  type: "triangle",
});
//do osc stuff
osc1.start();
const osc2 = new OscillatorNode(chickenCtx, {
  frequency: 329.628,
  type: "triangle",
  detune: -14,
});
//do osc stuff
osc2.start();
//using an options object {}
const fader = new GainNode(chickenCtx, { gain: 0.5 });
// fader.gain.value = 0.5;
//do gain stuff

const lfo = new OscillatorNode(chickenCtx, { frequency: 660 });
lfo.start();
const lfoAmt = new GainNode(chickenCtx, { gain: 100 });

lfo.connect(lfoAmt).connect(osc2.frequency);

osc1.connect(fader).connect(chickenCtx.destination);
osc2.connect(fader);

document.querySelector("button").onclick = () => {
  chickenCtx.resume();
  //get current time
  let now = chickenCtx.currentTime;

  //get rid of any current automation
  osc2.frequency.cancelScheduledValues(now);

  osc2.frequency.setValueAtTime(329.628, now);
  //   osc2.frequency.exponentialRampToValueAtTime(261.63, now + 10);
  //   osc2.detune.setValueAtTime(-100, now);
  //   osc2.detune.linearRampToValueAtTime(100, now + 2);
  //   osc2.detune.linearRampToValueAtTime(-14, now + 5);
};

// .addEventListener("click", () => chickenCtx.resume());
