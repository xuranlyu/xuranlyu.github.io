---
layout: academic
title: Two black holes, in 0.2 seconds of real data
description: The signal that everyone took for a test. Start from the raw LIGO recording of 14 September 2015, find the wave, and weigh the black holes that made it.
short: "Find the wave in the raw LIGO recording of 14 September 2015."
lead: The first gravitational wave came while the detectors were still being tested, and almost everyone thought that it was a fake.
topic: Hilbert spaces · Real LIGO data
demo: chirp
order: 0.2
figure: chirp
color: blue
math: true
story: true
---

<section class="story" data-for="chirp-demo" aria-label="The story">
  <ol>
    <li data-do="click [data-view='raw'];set mass 24">
      <h2>Monday, 14 September 2015</h2>
      <p>Two detectors in Washington State and Louisiana are being warmed up. The first real search is a few days away. At 9:50 in the morning, Greenwich time, both of them move. This is the recording. You cannot see anything, and neither could anyone else.</p>
    </li>
    <li data-do="click [data-view='clean'];set lag 0">
      <h2>An email in Hannover</h2>
      <p>Three minutes later a computer sends an automatic email. In Germany it is almost noon, and Marco Drago, a young physicist, opens it. Flatten the noise and you see what he saw. There are two short chirps, one from each detector.</p>
    </li>
    <li data-do="click [data-view='clean'];slide lag 0 30">
      <h2>It must be a test</h2>
      <p>It looked too good. A few people in the project were allowed to add a fake signal in secret, to see whether the others were awake. They had done it in 2010, and the others had fallen for it. Drago’s boss thought “an injection, obviously” and went to lunch. Meanwhile, slide one detector over the other. They agree when they are 7 milliseconds apart.</p>
    </li>
    <li data-do="click [data-view='clean'];set lag 30;slide mass 24 38">
      <h2>Nobody did it</h2>
      <p>Gabriela González, who spoke for the collaboration, spent a long day on the phone. The secret tests had not started yet. Nobody had put the signal there. So what was it? The pitch rises faster when the bodies are heavier. Move the mass until the curve fits, and you get two things far heavier than the Sun, only about 370 km apart.</p>
    </li>
    <li data-do="click [data-view='clean'];set lag 30;set mass 38">
      <h2>What had happened</h2>
      <p>Two black holes had met and become one, more than a billion years ago. The wave had been on its way since there was hardly anything on Earth but microbes. It arrived a few days before anyone was officially listening.</p>
    </li>
  </ol>
</section>

<div class="demo-widget" id="chirp-demo" data-base="{{ '/assets/profile/data/' | relative_url }}">
  <div class="demo-controls">
    <div class="demo-seg" role="group" aria-label="Choose a view of the data">
      <button type="button" class="is-on" data-view="raw">Raw recording</button>
      <button type="button" data-view="clean">Noise flattened</button>
    </div>
    <div class="demo-seg" role="group" aria-label="Listen">
      <button type="button" data-rate="1">Hear it</button>
      <button type="button" data-rate="2">One octave higher</button>
    </div>
  </div>
  <canvas data-role="main" height="300" role="img" aria-label="Strain at the two LIGO detectors around the merger"></canvas>
  <p class="demo-caption" data-role="raw-note">Two seconds of strain. What you see is the slow sway of the instruments. The gravitational wave is several hundred times smaller.</p>
  <p class="demo-caption" data-role="clean-note" hidden>The same data after each frequency is divided by its usual noise level. Now slide Livingston until it lies on Hanford.</p>
  <div class="demo-controls" data-role="lag-row" hidden>
    <label>Move Livingston <input aria-label="Time shift of the Livingston data" type="range" min="-82" max="82" step="1" value="0" data-role="lag" /> <span class="v"><span data-role="lag-out">0.0</span> ms</span></label>
    <span>Correlation <strong data-role="match">–</strong></span>
  </div>
  <canvas data-role="fit" height="260" role="img" aria-label="Hanford data with the best chirp of the chosen mass"></canvas>
  <div class="demo-controls" style="margin-top: 1rem">
    <label>Chirp mass <input aria-label="Chirp mass in solar masses" type="range" min="20" max="55" step="1" value="24" data-role="mass" /> <span class="v"><span data-role="mass-out">24</span> suns</span></label>
  </div>
  <canvas data-role="curve" height="170" role="img" aria-label="Signal-to-noise ratio against chirp mass"></canvas>
  <div class="demo-readout">
    <div><span class="k">signal-to-noise ratio, both detectors</span><span class="v" data-role="snr">–</span></div>
    <div><span class="k">total mass, if the two are equal</span><span class="v" data-role="total">–</span></div>
    <div><span class="k">distance between them at the peak</span><span class="v" data-role="gap">–</span></div>
    <div><span class="k">distance at which two black holes that heavy touch</span><span class="v" data-role="radii">–</span></div>
  </div>
  <p class="demo-caption" data-role="status" aria-live="polite"></p>
</div>

<div class="explanation" markdown="1">

## A signal under the noise

On 14 September 2015 the two LIGO detectors, in Hanford and in Livingston, were stretched by about one part in $$10^{21}$$. The noise in the raw recording is hundreds of times larger, but nearly all of it sits at low frequencies and in a few sharp lines. So change the way length is measured. Give each frequency a weight according to how noisy it usually is:

$$
\langle a,b\rangle=4\,\mathrm{Re}\int_0^\infty\frac{\hat a(f)\,\overline{\hat b(f)}}{S(f)}\,df .
$$

Here $$S$$ is the noise spectrum, which I estimate from the recording itself. This is an inner product, so the data live in a Hilbert space with a geometry made for this instrument. In that geometry the noise is about the same size in every direction, and the wave stands out.

{% include fig.liquid name="ch-spectrum" alt="Noise at Hanford and the strength of the wave" caption="The noise at Hanford, and on top of it the wave that was found. The tall spikes come from the power grid, from the wires that hold the mirrors and from calibration signals. Between about 40 and 250 Hz the wave is above the noise." %}

## Finding it is a projection

Suppose the wave has a known shape $$h$$ and an unknown size. The best size is the orthogonal projection of the data $$d$$ onto the line spanned by $$h$$, and the length of that projection is the signal-to-noise ratio:

$$
\rho=\frac{\langle d,h\rangle}{\lVert h\rVert}.
$$

By Cauchy–Schwarz no other linear filter does better. With the numerical relativity template that LIGO published, I get $$\rho=18.8$$ at Hanford and $$13.4$$ at Livingston. Away from the event, the loudest peak in the same 32 seconds is 4.6.

{% include fig.liquid name="ch-find" alt="Signal-to-noise ratio during 28 seconds" caption="The ratio ρ at every moment of the recording. Nothing else in these 28 seconds comes close." %}

You can also do without a template. The two detectors are 3,000 km apart and have nothing in common but the sky. Move Livingston by 7.3 ms and flip it, since the detectors face different ways, and the two recordings agree with a correlation of 0.79. In 228 other stretches of the recording, no shift that light could explain gives more than 0.40.

{% include fig.liquid name="ch-shift" alt="Agreement of the two detectors for different shifts" caption="How well Livingston agrees with Hanford when it is moved in time and flipped. The brown line is the event. The grey lines are the same comparison at 76 other moments." %}

## Weighing it with Newton

Two bodies in orbit lose energy to gravitational waves, so they draw closer and circle faster. To leading order the frequency depends on one number, the chirp mass $$\mathcal M$$:

$$
\dot f=\frac{96}{5}\,\pi^{8/3}\Big(\frac{G\mathcal M}{c^3}\Big)^{5/3}f^{11/3}.
$$

That is the brown curve. For each mass the page shows the best fit, and the ratio peaks near 38 suns. Two equal bodies with that chirp mass weigh about 87 suns together. The wave is strongest near 150 Hz, which means 75 orbits a second. By Kepler’s law they were then only about 370 km apart.

{% include fig.liquid name="ch-sweep" alt="How the frequency rises with time, with three curves" caption="How loud each frequency is, from moment to moment, at Hanford. The lines are Newton’s formula for three chirp masses. A light pair would rise too slowly and a heavy one too late." %}

Now rule out everything else. An ordinary star is over a million kilometres across. Two neutron stars are small enough and far too light. Two black holes of this mass would touch at about 260 km. Nothing else fits in the space.

{% include fig.liquid name="ch-scale" alt="Two black holes and two neutron stars, to scale" caption="What can circle 75 times a second, drawn to scale. The black holes are almost touching. The neutron stars fit, but a pair that light would sweep through these frequencies over many seconds, not a fifth of one." %}

## How good is this

The full analysis by the LIGO collaboration uses general relativity all the way through the merger. As seen from the Earth it gives a chirp mass near 30 suns, so the Newtonian estimate is about a quarter too high. That is expected, because Newton’s law fails in the last orbits, where the signal is loudest. The conclusion does not change.

{% include fig.liquid name="ch-einstein" alt="The recording with the waves of Newton and Einstein" caption="The last tenth of a second at Hanford. Newton’s wave follows Einstein’s almost to the end. Then the black holes merge, and he has nothing to say about that." %}

The argument for weighing the pair follows [_The basic physics of the binary black hole merger GW150914_](https://arxiv.org/abs/1608.01940). The data come from the [Gravitational Wave Open Science Center](https://www.gwosc.org/). The story follows [_Nature_](https://www.nature.com/articles/530261a) and a [talk by Peter Shawhan](https://physics.umd.edu/~pshawhan/gw/Shawhan_UMD_Feb2016.pdf) of the collaboration.

</div>
