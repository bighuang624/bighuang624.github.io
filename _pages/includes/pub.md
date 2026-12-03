My research focuses on **Physical AI**, with an emphasis on how robots can learn from diverse data, predict the consequences of their actions, and adapt to new tasks and environments. I connect **world and action modeling** with **scalable experience generation, generalizable learning, and efficient execution**. These efforts build on my earlier work in compositional generalization, meta-learning, and multimodal adaptation.

<style>
.research-directions .research-title { margin: 1.25em 0 0.35em; font-size: 1.1em; }
.research-directions .research-overview { margin: 0 0 0.5em; }
.research-directions ul { margin-top: 0.5em; }
.research-directions li { margin-bottom: 0.4em; }
.research-directions .research-related { margin: 0.5em 0 1em; font-size: 0.9em; }
</style>

<div class="research-directions">
  <h3 class="research-title">World &amp; Action Modeling</h3>
  <p class="research-overview">Connecting perception, prediction, and control through models of physical states, dynamics, and actions.</p>
  <ul>
    <li><strong>Unified action–world modeling:</strong> Bringing action generation and prediction of action outcomes into a single model, allowing the two capabilities to reinforce each other. <strong><a href="https://arxiv.org/abs/2506.21539">WorldVLA</a> → <a href="https://arxiv.org/abs/2511.17502">RynnVLA-002</a></strong>.</li>
    <li><strong>Spatial and dynamic world representations:</strong> Modeling geometry, motion, and world dynamics across embodiments. <a href="https://arxiv.org/abs/2607.06559">RynnWorld-4D</a>, <a href="https://arxiv.org/abs/2610.36791">RynnWorld-Latent</a>.</li>
    <li><strong>Action representations and behavior modeling:</strong> Learning transferable action representations and generative policies for robot control. <a href="https://arxiv.org/abs/2610.34356">RynnVLA-Latent</a>, <a href="https://ieeexplore.ieee.org/document/11445238">CARP</a>, <a href="https://link.springer.com/chapter/10.1007/978-3-031-72652-1_21">QUAR-VLA</a>.</li>
    <li><strong>Unified embodied modeling:</strong> Connecting multimodal understanding, generation, and robot control. <a href="https://arxiv.org/abs/2603.25406">MMaDA-VLA</a>, <a href="https://arxiv.org/abs/2610.32965">RynnUnify</a>.</li>
  </ul>
  <p class="research-related">Related collaborative work on embodied understanding: <a href="https://arxiv.org/abs/2602.14979">RynnBrain</a>, <a href="https://arxiv.org/abs/2607.17977">RynnBrain 1.1</a>.</p>
  <h3 class="research-title">Scalable Data &amp; Experience</h3>
  <p class="research-overview">Turning human demonstrations, diverse videos, and digital environments into scalable training experience for robots.</p>
  <ul>
    <li><strong>Human demonstrations and diverse videos:</strong> Learning from human behavior and heterogeneous video sources with limited robot action annotations. <a href="https://github.com/alibaba-damo-academy/RynnVLA-001">RynnVLA-001</a>, <a href="https://arxiv.org/abs/2610.34356">RynnVLA-Latent</a>.</li>
    <li><strong>Generated experience and digital interaction:</strong> Using world models for digital teleoperation and synthetic training rollouts. <a href="https://arxiv.org/abs/2607.06558">RynnWorld-Teleop</a>, <a href="https://arxiv.org/abs/2610.36791">RynnWorld-Latent</a>.</li>
    <li><strong>Reconstruction and simulation:</strong> Turning real-world observations into digital environments for robot learning. <a href="https://arxiv.org/abs/2603.11606">Articulat3D</a>, <a href="https://ieeexplore.ieee.org/document/11425018">RoboSimGS</a>.</li>
  </ul>
  <h3 class="research-title">Generalization &amp; Adaptation</h3>
  <p class="research-overview">Reusing learned knowledge to handle unseen combinations and adapt to new tasks with limited data and computation.</p>
  <ul>
    <li><strong>Compositional generalization:</strong> Recognizing unseen combinations of familiar concepts. <a href="https://ieeexplore.ieee.org/document/10656633">Troika</a>, <a href="https://doi.org/10.1145/3591106.3592225">Reference-Limited CZSL</a>, <a href="https://arxiv.org/abs/2408.17083">FCMA</a>.</li>
    <li><strong>Meta-learning and few-shot generalization:</strong> Learning transferable priors and representations to generalize from limited examples. <a href="https://ieeexplore.ieee.org/abstract/document/9747620">MRN</a>, <a href="https://link.springer.com/chapter/10.1007/978-3-031-20044-1_26">HTS</a>, <a href="https://ojs.aaai.org/index.php/AAAI/article/view/16957">AGAM</a>.</li>
    <li><strong>Transfer and efficient adaptation:</strong> Adapting pretrained multimodal models to new tasks at low training cost. <a href="https://ieeexplore.ieee.org/document/10203679">VoP</a>, <a href="https://ieeexplore.ieee.org/document/10688132">DARA</a>, <a href="https://github.com/OpenHelix-Team/VLA-Adapter">VLA-Adapter</a>.</li>
    <li><strong>Value modeling and learning from feedback:</strong> Learning value and progress signals that support robot policy learning and improvement. <a href="https://arxiv.org/abs/2608.09853">RynnValue</a>.</li>
  </ul>
  <h3 class="research-title">Reasoning, Interaction &amp; Execution</h3>
  <p class="research-overview">Using spatial understanding, temporal context, and feedback to guide long-horizon action under practical execution constraints.</p>
  <ul>
    <li><strong>Spatial and temporal understanding:</strong> Studying spatial reasoning and evaluating understanding of ongoing robot activities. <a href="https://proceedings.neurips.cc//paper_files/paper/2025/hash/b3732a13897c4cea145c3bdece80de64-Abstract-Conference.html">SSR</a>, <a href="https://arxiv.org/abs/2609.36605">RoboChrono</a>.</li>
    <li><strong>Prediction-guided planning and long-horizon action:</strong> Using history and future predictions to organize robot behavior. <a href="https://arxiv.org/abs/2512.09928">HiF-VLA</a>, <a href="https://arxiv.org/abs/2508.19958">Long-VLA</a>.</li>
    <li><strong>Adaptive and real-time execution:</strong> Adjusting action horizons and reducing latency during robot operation. <a href="https://arxiv.org/abs/2607.01804">VLA-Corrector</a>, <a href="https://ieeexplore.ieee.org/document/11127693">QUART-Online</a>, <a href="https://arxiv.org/abs/2412.09265">SDM Policy</a>.</li>
    <li><strong>Efficient multimodal inference:</strong> Reducing computation and memory costs through efficient architectures, caching, and token reduction. <a href="https://ojs.aaai.org/index.php/AAAI/article/view/33131">Cobra</a>, <a href="https://openreview.net/forum?id=yYZbZGo4ei">FastCache</a>, <a href="https://arxiv.org/abs/2509.01552">V²Drop</a>.</li>
  </ul>
</div>

**Looking ahead**, I am interested in agents that accumulate experience, use context, memory, and tools to solve long-horizon tasks, and improve their capabilities and learning processes through feedback.
