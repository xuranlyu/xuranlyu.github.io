---
layout: academic
title: Math Notes Studio
permalink: /software/
nav: true
nav_label: Software
nav_order: 4.25
studio: true
description: Try Math Notes Studio, a local LaTeX editor for writing proofs, revisiting questions and reading the compiled PDF alongside the source.
---

<header class="page-head studio-head">
  <div class="studio-label"><img src="/assets/studio/mark.svg" width="28" height="28" alt=""> Software · v0.1.0</div>
  <h1>Math Notes Studio</h1>
  <p>I built this LaTeX editor to keep questions next to the proof steps that prompted them. I can write a note, check the compiled PDF and collect questions for office hours without leaving the editor.</p>
  <div class="actions">
    <a class="primary" href="https://github.com/xuranlyu/math-notes-studio/releases/download/v0.1.0/math-notes-studio-0.1.0.zip">Download v0.1.0 ↓</a>
    <a href="https://github.com/xuranlyu/math-notes-studio">View on GitHub ↗</a>
    <a href="#walkthrough">Watch 60 seconds</a>
  </div>
  <small>Requires Python 3.10+ and TeX with latexmk. Includes a macOS launcher.</small>
</header>

<section class="studio-more" aria-labelledby="more-title">
  <h2 id="more-title">What does a theorem stand on?</h2>
  <p>My other tool. Type the name of a theorem that Lean has checked, and see how much lies under it, on how many levels, and which axioms it uses. The central limit theorem rests on 55,220 other things.</p>
  <p><a class="text-link" href="{{ '/software/stands-on/' | relative_url }}">Look up a theorem <span>→</span></a></p>
</section>

<section class="studio-try" aria-labelledby="try-title">
  <h2 id="try-title">Try a formula</h2>
  <p>Edit the LaTeX or choose another example. This small demo renders math in your browser with KaTeX. Full PDF compilation runs in the local app.</p>
  <div class="studio-box">
    <div class="studio-bar">
      <label for="preset">Example</label>
      <select id="preset">
        <option value="wait">First success</option>
        <option value="heat">Heat equation</option>
        <option value="projection">Conditional expectation</option>
      </select>
      <button type="button" id="reset-formula">Reset</button>
    </div>
    <div class="studio-pair">
      <div class="studio-input">
        <label for="formula-input">LaTeX source</label>
        <textarea id="formula-input" spellcheck="false" rows="5" autocorrect="off" autocapitalize="none" maxlength="1200" aria-describedby="formula-status"></textarea>
      </div>
      <div class="studio-preview">
        <span>Live preview</span>
        <div id="formula-output" aria-live="polite"></div>
      </div>
    </div>
    <div class="studio-foot">
      <span role="status" id="formula-status">Loading preview…</span>
      <button type="button" id="save-tex">Save .tex ↓</button>
    </div>
  </div>
  <noscript>Enable JavaScript to try the live formula editor.</noscript>
  <p id="formula-story"></p>
</section>

<section class="studio-film" id="walkthrough">
  <h2>Inside a probability notebook</h2>
  <p>How many tosses does it take to get the first heads? This illustrated walkthrough follows the proof from its LaTeX source to the compiled notebook.</p>
  <video controls playsinline preload="none" poster="/assets/studio/poster.jpg" aria-label="A silent, captioned walkthrough of the sample notebook">
    <source src="/assets/studio/walkthrough.mp4" type="video/mp4">
    <a href="/assets/studio/walkthrough.mp4">Download the walkthrough</a>
  </video>
  <p>In the local editor, switch between source and visual editing, double-click the PDF to return to a proof, and mark a step to revisit. The sample uses <code>\redflag</code> for a common mistake and <code>\ohq</code> for a question about independence.</p>
  <p><a href="https://github.com/xuranlyu/math-notes-studio#quick-start">Installation instructions</a> · <a href="https://github.com/xuranlyu/math-notes-studio/tree/v0.1.0/library/probability">Sample notebook</a> · <a href="/assets/studio/THIRD_PARTY.txt">Third-party notices</a></p>
</section>
