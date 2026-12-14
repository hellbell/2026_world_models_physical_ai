/* Chapter order. Each chapter is its own HTML file; → on the last slide opens the next one.
   tools/build_single.py merges them in this order into one presentation file.
   skip:true preserves an omitted chapter in the source while presentation navigation passes over it. */
window.DECK_CHAPTERS = [
  { file: "00_intro.html", title: "Intro", short: "Intro" },
  { file: "01_simulate_world_models.html", title: "Part 1: Simulate", short: "Part 1" },
  { file: "02_plan_latent_world_models.html", title: "Part 2: Plan", short: "Part 2" },
  { file: "03_act_world_action_models.html", title: "Part 3: Act", short: "Part 3" },
  { file: "04_closing_future_work.html", title: "Closing & Future Work", short: "Closing" }
];
