# 📢 News

<style>
.news-toggle-btn {
  border: 1px solid #224b8d;
  background: #fff;
  color: #224b8d;
  padding: 4px 10px;
  font-size: 0.9rem;
  cursor: pointer;
  margin: 4px 0 10px;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}
.news-toggle-btn.is-active {
  background: #224b8d;
  color: #fff;
  border-color: #224b8d;
}
.news-toggle-btn:hover {
  background: #224b8d;
  color: #fff;
  border-color: #224b8d;
}
.news-year.is-hidden {
  display: none;
}
.news-model-toggle {
  display: inline-block;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: #000;
  font-size: 12px;
  cursor: pointer;
  vertical-align: baseline;
}
.news-model-toggle:focus-visible { outline: 2px solid #224b8d; outline-offset: 2px; }
.news-model-announcement ul[hidden] { display: none; }
</style>

* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/12/02</span> **[Neso from MolinX]** We presented [Neso](https://molinx.com/research/neso/), a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation. [Models](https://huggingface.co/collections/molinx-ai/neso) and [code](https://github.com/molinx-ai/Neso) are available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/12/01</span> **[AAAI'27]** S²-LMA got accepted for AAAI 2027! It is a cost-efficient Self-Supervised Language–Motion Alignment strategy that automatically converts raw motion sequences into large-scale, diverse, and semantically aligned language–motion pairs through compositional motion quantization and structured augmentation tasks.
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/11/19</span> **[Preprint]** We presented [MemFolder](https://arxiv.org/abs/2611.26427), a structure-guided memory folding framework that sequentially reduces record count and context length for long-term agents.
<ul class="news-model-announcement">
  <li><span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/10/28</span> <strong>[RynnBot Models]</strong> We presented several physical AI foundation models in the past few days!
    <button type="button" class="news-model-toggle" aria-expanded="false" aria-controls="rynn-model-news" aria-label="Show model announcements"><span aria-hidden="true">▶</span></button>
    <ul id="rynn-model-news" hidden>
      <li><span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/10/28</span> <strong>[RynnWorld-Latent]</strong> We released <a href="https://arxiv.org/abs/2610.36791">RynnWorld-Latent</a>, which learns cross-embodiment world dynamics via 3D-grounded latent actions, enabling joint pretraining on diverse video sources and synthetic data generation for improved robot policy performance. See <a href="https://alibaba-damo-academy.github.io/RynnWorld-Latent.github.io/">Project page</a> for more details!</li>
      <li><span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/10/27</span> <strong>[RynnVLA-Latent]</strong> We released <a href="https://arxiv.org/abs/2610.34356">RynnVLA-Latent</a>, which combines residual feature prediction, camera-compensated 3D-flow supervision, and camera-motion decoupling to construct continuous transition representations without native robot-action labels. See <a href="https://alibaba-damo-academy.github.io/RynnVLA-Latent.github.io/">Project page</a> for more details!</li>
      <li><span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/10/26</span> <strong>[RynnUnify]</strong> We released <a href="https://arxiv.org/abs/2610.32965">RynnUnify</a>, a 16B unified embodied model that integrates visual planning, physical reasoning, and robot control, achieving state-of-the-art results on long-horizon embodied tasks! See <a href="https://alibaba-damo-academy.github.io/RynnUnify.github.io/">Project page</a> for more details!</li>
    </ul>
  </li>
</ul>
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/10/02</span> **[TCSVT]** [Sparse-Tuning](https://arxiv.org/abs/2405.14700), an efficient parameter-efficient fine-tuning framework for ViTs, got accepted for IEEE Transactions on Circuits and Systems for Video Technology! [Code](https://github.com/liuting20/Sparse-Tuning) has been available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/09/30</span> **[Preprint]** We released [RoboChrono](https://arxiv.org/abs/2609.36605), a real robot benchmark for streaming task understanding, evaluating seven tasks grouped into recognition, alignment, and temporal grounding, covering action understanding and anticipation, visual correspondence, temporal ordering, and action localization!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/09/25</span> **[NeurIPS'26]** Two papers, [RynnVLA-002](https://arxiv.org/abs/2511.17502) (the upgraded version of WorldVLA) and [VLA-Corrector](https://arxiv.org/abs/2607.01804), got accepted for NeurIPS 2026!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/09/20</span> **[TMLR]** [MAPGD](https://arxiv.org/abs/2509.11361), a multi-agent framework for black-box prompt optimization, got accepted for TMLR! See [Github](https://github.com/kawhiiiileo/MAPGD) for more details!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/07/27</span> **[RynnValue]** We presented [RynnValue](https://arxiv.org/abs/2608.09853), a scalable value foundation model that predicts temporal distance to goals directly from observations and language instructions. Without relying on manual preference or progress labels, it serves as a zero-shot generalist **value function** to provide scalable **rewards** for policy learning across diverse robots, tasks, and viewpoints. See [Project page](https://alibaba-damo-academy.github.io/RynnValue.github.io/) for more details! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/12/17</span> RynnValue got accepted for ICLR 2027!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/07/20</span> **[RynnBrain 1.1]** We presented [RynnBrain 1.1](https://arxiv.org/abs/2607.17977), a systematic upgrade of RynnBrain for embodied intelligence. RynnBrain 1.1 is released in three scales: 2B, 9B, and 122B-A10B. See [Project page](https://alibaba-damo-academy.github.io/RynnBrain) for more details and amazing videos!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/07/10</span> **[ACMMM'26]** [MMaDA-VLA](https://arxiv.org/abs/2603.25406), a fully native pre-trained large diffusion VLA model that unifies multi-modal understanding and generation in a single framework, got accepted for ACMMM 2026! See [Project page](https://yliu-cs.github.io/MMaDA-VLA/) for more details!
<ul class="news-model-announcement">
  <li><span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/07/08</span> <strong>[RynnWorld]</strong> We presented <a href="https://arxiv.org/abs/2607.06559">RynnWorld-4D</a> and <a href="https://arxiv.org/abs/2607.06558">RynnWorld-Teleop</a>!
    <button type="button" class="news-model-toggle" aria-expanded="false" aria-controls="rynn-world-news" aria-label="Show model announcements"><span aria-hidden="true">▶</span></button>
    <ul id="rynn-world-news" hidden>
      <li><strong>RynnWorld-4D</strong> is a 4D embodied world model that co-produces future RGB frames, depth maps, and optical flow from a single RGB-D image and a language instruction within one unified diffusion process. We further introduce <strong>RynnWorld-4D-Policy</strong>, an inverse dynamics head that consumes the internal 4D representations of RynnWorld-4D in a single forward pass, bypassing costly multi-step denoising, to output robot actions in a closed-loop manner. This positions RynnWorld-4D as a powerful <strong>4D action planner</strong> for next-generation robotic learning. See <a href="https://alibaba-damo-academy.github.io/RynnWorld-4D.github.io">Project page</a> for more details! Got <a href="https://huggingface.co/papers/2607.06559">#1 Paper of the day</a> on huggingface papers!</li>
      <li><strong>RynnWorld-Teleop</strong> is an action-conditioned world model for <strong>digital teleoperation</strong>, replacing the physical robot to decouple data collection from real-world constraints. Policies trained solely on its generated data achieve zero-shot Sim2Real transfer across diverse bimanual tasks, and augmenting real-world datasets with our digital teleoperation data consistently improves success rates. This positions RynnWorld-Teleop as a high-fidelity, scalable <strong>data engine</strong> for next-generation robotic learning. See <a href="https://alibaba-damo-academy.github.io/RynnWorld-Teleop.github.io">Project page</a> for more details! Got <a href="https://huggingface.co/papers/2607.06558">#3 Paper of the day</a> on huggingface papers!</li>
    </ul>
  </li>
</ul>
<div id="news-older" class="news-year is-hidden" markdown="1">

<!-- * <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/07/03</span> **[Preprint]** We released [VLA-Corrector](https://arxiv.org/abs/2607.01804), a lightweight corrective inference framework for action-chunked VLA policies! -->
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/06/18</span> **[ECCV'26]** [Articulat3D](https://arxiv.org/abs/2603.11606), a novel framework for constructing high-fidelity digital twins of articulated objects from casually captured monocular videos, got accepted for ECCV 2026! See [Project page](https://maxwell-zhao.github.io/Articulat3D/) for the overview video!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/06/02</span> **[Preprint]** We released [STaR-KV](https://arxiv.org/abs/2606.01790), a training-free KV cache compression framework for GUI agents!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/02/21</span> **[CVPR'26]** 2 papers ([HiF-VLA](https://arxiv.org/abs/2512.09928) and [V²Drop](https://arxiv.org/abs/2509.01552)) got accepted for CVPR 2026 (Main Conference)! 
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/02/18</span> **[RA-L]** [RoboSimGS](https://arxiv.org/abs/2510.10637), a novel Real2Sim2Real framework that converts multi-view real-world images into scalable, high-fidelity, and physically interactive simulation environments for robotic manipulation, got accepted for RA-L! See [Project page](https://robosimgs.github.io/) for the overview video!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/02/10</span> **[RynnBrain]** We presented [RynnBrain](https://alibaba-damo-academy.github.io/RynnBrain.github.io/), an embodied foundation model grounded in physical reality, including dense (2B, 8B) and MoE (30B) variants, alongside three specialized models: RynnBrain‑Plan (manipulation planning), RynnBrain‑Nav (navigation), and RynnBrain‑CoP (spatial reasoning). See [Github](https://github.com/alibaba-damo-academy/RynnBrain) and [Chinese report from 机器之心](https://mp.weixin.qq.com/s/53UMfJL6VG-TAA4KJNv8Mg). <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/02/19</span> We released the [technical report](https://arxiv.org/pdf/2602.14979)!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/01/31</span> **[ICRA'26]** [RynnVLA-001](https://arxiv.org/abs/2509.15212), the VLA foundation model, got accepted for ICRA 2026!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/01/22</span> **[Talk]** I gave a talk titled *Physical AI Ecosystem: Tackling the Key Barriers to Embodied Intelligence* in [AAAI-26 Interactive Industry Sessions](https://aaai.org/conference/aaai/aaai-26/interactive-industry-sessions/#Alibaba).
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/12/11</span> **[Preprint]** We released [HiF-VLA](https://arxiv.org/abs/2512.09928) (Hindsight, Insight, and Foresight for VLAs), a unified framework that encodes past dynamics through hindsight priors, anticipates future motion via foresight reasoning, and integrates both through a hindsight-modulated joint expert to enable a "**think-while-acting**" paradigm for long-horizon manipulation! [Project page](https://hifvla.github.io) and [Code](https://github.com/OpenHelix-Team/HiF-VLA) are available! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2026/02/21</span> HiF-VLA got accepted for CVPR 2026!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/11/24</span> **[Preprint]** We released [RynnVLA-002](https://arxiv.org/abs/2511.17502), an upgraded version of WorldVLA, a more powerful VLA and world model unified model! Get videos and code at [Github](https://github.com/alibaba-damo-academy/RynnVLA-002)!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/11/08</span> **[AAAI'26]** 4 papers got accepted for AAAI 2026! They included training-free MLLM inference acceleration methods [FiCoCo](https://arxiv.org/abs/2411.17686) and [GlobalCom<sup>2</sup>](https://arxiv.org/abs/2501.05179), dexterous grasping policy [AffordDex](https://arxiv.org/abs/2508.08896), and tiny-scale VLA [VLA-Adapter](https://arxiv.org/abs/2509.09372).
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/09/19</span> **[NeurIPS'25]** [SSR](https://arxiv.org/abs/2505.12448) got accepted for NeurIPS 2025! The work transforms raw depth data into structured, interpretable textual CoT, enhancing spatial reasoning capabilities of MLLMs. See [Project page](https://yliu-cs.github.io/SSR/) and [Github](https://github.com/yliu-cs/SSR)!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/09/12</span> **[Preprint]** We released [VLA-Adapter](https://arxiv.org/abs/2509.09372), which reduces reliance on large-scale VLMs and extensive pre-training by using a lightweight Policy module with Bridge Attention, achieving SOTA performance and fast inference speed with minimal computational resources! [Checkpoint](https://huggingface.co/VLA-Adapter) has been available! See [Project page](https://vla-adapter.github.io/) for more details. Got [#1 Paper of the day](https://huggingface.co/papers/2509.09372) on huggingface papers! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/11/08</span> VLA-Adapter got accepted for AAAI 2026 Oral!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/08/13</span> **[Preprint]** We released [AffordDex](https://arxiv.org/abs/2508.08896), a universal grasping policy for dexterous hands with an inherent understanding of both motion priors and object affordances! Grasping videos can be found in [Project page](https://afforddex.github.io/)! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/11/08</span> AffordDex got accepted for AAAI 2026!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/08/08</span> **[DAMO RynnBot]** We open-sourced [RynnEC](https://github.com/alibaba-damo-academy/RynnEC): a video MLLM for embodied cognition tasks, [RynnVLA-001](https://github.com/alibaba-damo-academy/RynnVLA-001): a VLA model based on pretrained video generation model, [RynnRCP](https://github.com/alibaba-damo-academy/RynnRCP): a complete set of robot service agreements and frameworks! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/08/11</span> We released the [technical blog](https://huggingface.co/blog/Alibaba-DAMO-Academy/rynnvla-001) for RynnVLA-001! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/09/19</span> We released the [technical report](https://arxiv.org/abs/2509.15212) for RynnVLA-001!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/08/02</span> **[CoRL'25]** [Long-VLA](https://arxiv.org/abs/2508.19958), a novel framework designed to enhance VLA models for challenging **long-horizon** robotic manipulation tasks, got accepted for CoRL 2025!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/07/24</span> **[DAMO RynnBot]** We released [RynnBot PlayGround Beta](https://developer.damo-academy.com/playground), a platform that provides data management, SOTA VLA models, model training and validation, cloud-edge collaborative deployment, and so on! Welcome to follow our continuous progress!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/06/27</span> **[Preprint]** We released [WorldVLA](https://arxiv.org/abs/2506.21539), an autoregressive action world model that unifies action and image understanding and generation! [Code](https://github.com/alibaba-damo-academy/WorldVLA) has been available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/06/26</span> **[ICCV'25]** [CARP](https://arxiv.org/abs/2412.06782), **C**oarse-to-fine **A**uto**R**egressive **P**rediction for visuomotor policy learning, got accepted for ICCV 2025! The approach produces highly accurate and smooth robot actions, achieving up to a 10% improvement of success rates, and delivers 10x faster inference compared to state-of-the-art policies. Paper, code and cool videos can be found in [Project page](https://carp-robot.github.io/)!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/05/22</span> **[Preprint]** We released [VARD](https://arxiv.org/abs/2505.15791), a novel RL fine-tuning method on diffusion-based generative models for both protein structure and text-to-image synthesis, enhancing sample quality with improved efficiency, effective mitigation of reward hacking, and broad applicability.
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/05/07</span> **[Preprint]** We released [OpenHelix](https://arxiv.org/abs/2505.03912), a low-cost open-source dual-system VLA with systematic empirical evaluations on the core design elements. [Code](https://github.com/OpenHelix-robot/OpenHelix/) and [List of papers](https://github.com/OpenHelix-robot/awesome-dual-system-vla/) have been available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/03/31</span> **[Preprint]** We released [Unicorn](https://arxiv.org/abs/2503.22655) to explore the question: can high-quality multimodal training data be synthesized purely from text?
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/03/28</span> **[Survey Preprint]** We released [Exploring the Evolution of Physics Cognition in Video Generation: A Survey](https://arxiv.org/abs/2503.21765), which dives deep into the development of physics cognition in video generation, from basic perception to active cognition! [List of papers](https://github.com/minnie-lin/Awesome-Physics-Cognition-based-Video-Generation) has been available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/03/11</span> **[TCSVT]** [M2IST](https://arxiv.org/abs/2407.01131), a novel Multi-Modal Interactive Side-Tuning method that effectively addresses the challenges of insufficient multi-modal interaction and high GPU memory consumption, got accepted for IEEE Transactions on Circuits and Systems for Video Technology! [Code](https://github.com/xuyang-liu16/M2IST) has been available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/02/24</span> **[Preprint]** We released [Humanoid-VLA](https://arxiv.org/abs/2502.14795), a novel framework that integrates language understanding, egocentric scene perception, and motion control, enabling universal humanoid control!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/01/28</span> **[ICRA'25]** [QUART-Online](https://arxiv.org/abs/2412.15576), a novel latency-free quadruped MLLM model that achieves real-time inference while boosting the success rate across various tasks by 65%, got accepted for ICRA 2025! See [Project page](https://quart-online.github.io/).
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/01/23</span> **[ICLR'25]** [ToCa](https://arxiv.org/abs/2410.05317), a token-wise feature caching method that achieves a 2x acceleration for PixArt-α, OpenSora, and DiT while maintaining nearly lossless generation quality, got accepted for ICLR 2025! [Code](https://github.com/Shenyi-Z/ToCa) has been available!
* <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/01/10</span> **[Preprint]** We released [GlobalCom<sup>2</sup>](https://arxiv.org/abs/2501.05179), a "global-to-local" approach for training-free acceleration of high-resolution MLLMs with AnyRes strategy. [Code](https://github.com/xuyang-liu16/GlobalCom2) has been available! <span style="font-size:12px;color:#FFFFFF;background-color:#007ec6;padding:1px 5px 1.5px 5px;">2025/11/08</span> GlobalCom<sup>2</sup> got accepted for AAAI 2026!
</div>
<button type="button" class="news-toggle-btn" data-target="news-older" aria-controls="news-older" aria-expanded="false">Show more</button>

<script>
(function () {
  var btn = document.querySelector(".news-toggle-btn");
  var panel = document.getElementById("news-older");
  if (!btn || !panel) return;
  function setExpanded(expanded) {
    panel.classList.toggle("is-hidden", !expanded);
    btn.classList.toggle("is-active", expanded);
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
    btn.textContent = expanded ? "Show less" : "Show more";
  }
  btn.addEventListener("click", function () {
    setExpanded(panel.classList.contains("is-hidden"));
  });
  setExpanded(false);
})();
</script>

<script>
(function () {
  document.querySelectorAll('.news-model-toggle').forEach(function (button) {
    var content = document.getElementById(button.getAttribute('aria-controls'));
    if (!content) return;
    button.addEventListener('click', function () {
      var expanded = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', (expanded ? 'Hide' : 'Show') + ' model announcements');
      button.querySelector('span').textContent = expanded ? '▼' : '▶';
      content.hidden = !expanded;
    });
  });
})();
</script>
