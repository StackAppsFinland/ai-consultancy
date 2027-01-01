const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="/icons.svg#${name}"/></svg>`;
const steps = [
  ["Business goals", "target"],
  ["People & knowledge", "people"],
  ["Privacy & access", "shield"],
  ["Pilot planning", "flag"],
  ["Review & copy", "clip"],
];
const goalIcons = ["search", "file", "chart", "code", "headset", "repeat", "shield", "chip", "more"];
const demo = {
  1: "Example: Koivu Parts Oy (fictional), industrial maintenance in Tampere and Turku. 120 staff. Service lead.",
  2: ["Finding company knowledge", "Reviewing documents", "Customer support"],
  3: "Help technicians find the correct replacement part. A new product revision has made it harder to match older machines.",
  4: "Which filter fits a K-40 revision B? Give the approved part, quote the manual page and show whether Tampere has stock.",
  5: "Staff search PDFs and the service wiki, then check the inventory screen. A senior technician confirms compatibility.",
  6: "About 300 checks a month at 15 minutes each including review. Around 30 need a second lookup.",
  7: "Start with 10 service technicians, then 45. Up to 6 simultaneous enquiries around 08:00.",
  8: "Finnish questions, English PDF manuals including scans, and answers in Finnish. Swedish support later.",
  9: ["Shared files / SharePoint", "Confluence / other wiki", "Orders / stock / finance", "Supplier publications"],
  10: "Start with 800 approved PDF manuals on the local file share and the inventory system. Engineering owns manuals; logistics owns stock.",
  11: "Engineering signs off revisions monthly. A conflicting supplier bulletin must be flagged. Check stock live or report unavailable.",
  12: "Corporate sign-in. Service technicians may read manuals and their depot stock, not prices or personnel records. IT manages groups.",
  13: ["Internal procedures", "Source code / inventions"],
  14: "Supplier agreements limit redistribution. Privacy lead to confirm retention of staff query history. No automated decisions about people.",
  15: "Keep internal prompts, processing, backups and files on company premises in Finland. Must work through internet outages.",
  16: ["Find and cite information", "Check live status", "Suggest next steps"],
  17: "Never order parts, approve a repair or update stock. Refer conflicting sources to the senior technician.",
  18: "Staff only in the pilot. Later consider public product guidance; no customer account access planned.",
  19: "Reduce typical lookup time from 15 to 5 minutes without more errors. The service lead will verify answers and citations.",
  20: "Stop for cross-depot disclosures or unsupported compatibility claims. Pause if staff spend longer reviewing answers than searching.",
  21: "Existing equipment and IT support during office hours. Keep the manual search procedure available. Need training in Finnish.",
  22: "Up to EUR 12,000 for the pilot, excluding VAT. Rollout and ongoing costs not yet agreed.",
  23: "Decide this quarter. Operations director sponsors the pilot; engineering and IT must approve.",
  24: "Compare improved search with a private assistant. Outline the smallest useful pilot and costs to confirm before buying hardware.",
};

const answers = {};
let sections, soul, current = 0, isDemo = false;
let brief, noticeTimer;

// Interpolate between two profiles to draw the contour lines of the header.
function drawTerrain() {
  const terrain = $("#terrain");
  for (let i = 0; i <= 52; i++) {
    const t = i / 52;
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", `M-10 ${105 + 85*t}
      C165 ${190 - 110*t} ${188 + 90*t} ${-46 + 278*t} ${390 + 122*t} ${95 + 78*t}
      S${607 + 70*t} ${-62 - 60*t} 826 ${48 + 118*t}`);
    path.setAttribute("opacity", .52 + .44 * t);
    terrain.append(path);
  }
}

function notify(message) {
  clearTimeout(noticeTimer);
  $("#notice").textContent = message;
  noticeTimer = setTimeout(() => $("#notice").textContent = "", 4500);
}

function confirmChange(title, text, action) {
  const dialog = $("dialog");
  $("#confirmTitle").textContent = title;
  $("#confirmText").textContent = text;
  $("#confirmButton").textContent = action;
  dialog.returnValue = "";
  return new Promise(resolve => {
    dialog.onclose = () => resolve(dialog.returnValue === "yes");
    dialog.showModal();
  });
}

function filled(id) {
  const value = answers[id];
  return Array.isArray(value) ? value.length > 0 : Boolean(value?.trim());
}

function progress() {
  const count = sections.flat().filter(q => filled(q.id)).length;
  $("#meter").value = count;
  $("#percent").textContent = `${Math.round(count / 24 * 100)}%`;
  $("#count").textContent = `${count} of 24 questions answered`;
  document.querySelectorAll("nav button").forEach((button, index) => {
    const complete = sections[index]?.every(q => filled(q.id));
    button.classList.toggle("complete", Boolean(complete));
    if (index === current) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
    const number = button.querySelector(".number");
    const symbol = index === 4 ? "clip" : complete && index !== current ? "check" : "";
    if (symbol && number.dataset.symbol !== symbol) number.innerHTML = icon(symbol);
    if (!symbol) number.textContent = String(index + 1);
    number.dataset.symbol = symbol;
  });
}

function question({ id, label, hint, choices }) {
  const multiple = choices.length > 0;
  const group = document.createElement(multiple ? "fieldset" : "div");
  group.className = "question";
  const title = document.createElement(multiple ? "legend" : "label");
  title.textContent = `${id}. ${label}`;
  const help = document.createElement("p");
  help.id = `hint${id}`;
  help.className = "hint";
  help.textContent = multiple ? "Select all that apply." : hint;
  group.append(title, help);
  if (multiple) {
    group.setAttribute("aria-describedby", help.id);
    const grid = document.createElement("div");
    grid.className = "choices";
    choices.forEach((choice, index) => {
      const option = document.createElement("label");
      option.className = "choice";
      if (id === 2) option.innerHTML = icon(goalIcons[index] || "more");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = choice;
      box.checked = answers[id]?.includes(choice) ?? false;
      option.append(choice, box);
      grid.append(option);
    });
    grid.onchange = () => {
      answers[id] = Array.from(grid.querySelectorAll(":checked"), box => box.value);
      progress();
    };
    group.append(grid);
  } else {
    const field = document.createElement("textarea");
    field.rows = 2;
    title.htmlFor = field.id = `q${id}`;
    field.setAttribute("aria-describedby", help.id);
    field.placeholder = id === 1 ? "e.g. Nordic Parts Oy, manufacturing, Finland, 120 employees..." : "Type your answer here...";
    field.autocomplete = "off";
    field.value = answers[id] || "";
    field.oninput = () => {
      answers[id] = field.value;
      progress();
    };
    group.append(field);
  }
  return group;
}

function results() {
  const groups = sections.map((group, index) => {
    const entries = group.map(({ id, label }) => {
      const value = answers[id];
      const answer = Array.isArray(value) ? value.join("; ") : value?.trim();
      return `${id}. ${label}\n${answer || "[Not answered]"}`;
    });
    return `## ${steps[index][0]}\n\n${entries.join("\n\n")}`;
  });
  return `${soul}\n\n---\n\n# Discovery responses${isDemo ? " (fictional demo)" : ""}\n\n${groups.join("\n\n")}`;
}

async function copyBrief() {
  const field = $("#brief");
  if (!field.value.trim()) return notify("There is no text to copy.");
  try {
    await navigator.clipboard.writeText(field.value);
    notify("Copied to clipboard. Paste into your approved LLM.");
  } catch {
    field.focus();
    field.select();
    notify("Text selected. Use your device's Copy command to copy it.");
  }
}

function review(content) {
  const source = results();
  if (!brief || brief.text === brief.source) brief = { source, text: source };
  const stale = brief.source !== source;
  content.innerHTML = `
    <p class="summary">The brief includes the consultant instructions from SOUL.md and your answers. Review or redact it here, then paste it into an approved LLM for recommendations. Nothing is sent automatically.</p>
    <div class="between copyRow">
      <button class="outline" id="rebuild">${icon("reset")}Rebuild from answers</button>
      <button class="primary" id="copy">${icon("copy")}Copy to clipboard</button>
    </div>
    <label class="reviewLabel" for="brief">Consultancy brief</label>
    <p class="hint" id="briefInfo"></p>
    <textarea id="brief" aria-describedby="briefInfo" autocomplete="off"></textarea>`;
  $("#briefInfo").textContent = stale ?
    "Your answers changed after you edited this brief. Rebuild it and check redactions again before copying." :
    `${$("#count").textContent}. Edits here only change the copied text.`;
  $("#brief").value = brief.text;
  $("#brief").oninput = event => { brief.text = event.target.value; };
  $("#copy").disabled = stale;
  $("#copy").onclick = copyBrief;
  $("#rebuild").onclick = async () => {
    if (brief.text !== brief.source && !await confirmChange("Rebuild this brief?",
      "Your latest answers will replace all manual edits and redactions in the brief.", "Rebuild")) return;
    brief = undefined;
    review(content);
    footer(content);
  };
}

function footer(content) {
  const row = document.createElement("div");
  row.className = "bottom between";
  if (current > 0) {
    const back = document.createElement("button");
    back.className = "plain";
    back.innerHTML = `${icon("left")} Back`;
    back.onclick = () => show(current - 1);
    row.append(back);
  } else {
    row.innerHTML = "<p>Estimates are fine. Skip anything you don't know.</p>";
  }
  if (current < 4) {
    const next = document.createElement("button");
    next.className = "primary";
    next.innerHTML = `${current === 3 ? "Review & copy" : "Continue"} ${icon("right")}`;
    next.onclick = () => show(current + 1);
    row.append(next);
  }
  content.append(row);
}

function show(index, initial = false) {
  clearTimeout(noticeTimer);
  $("#notice").textContent = "";
  current = index;
  progress();
  $("#demoNote").hidden = !isDemo;
  $("#heading").textContent = steps[index][0];
  $("#symbol").setAttribute("href", `/icons.svg#${steps[index][1]}`);
  $("#step").textContent = index < 4 ? `Section ${index + 1} of 4` : "Final step";
  const content = $("#content");
  content.replaceChildren();
  if (index === 4) review(content);
  else content.append(...sections[index].map(question));
  footer(content);
  if (!initial) {
    $("#heading").focus({ preventScroll: true });
    window.scrollTo(0, 0);
    content.classList.remove("reveal");
    requestAnimationFrame(() => content.classList.add("reveal"));
  }
}

async function start(useDemo) {
  if ((sections.flat().some(q => filled(q.id)) || brief && brief.text !== brief.source) &&
      !await confirmChange(useDemo ? "Load fictional answers?" : "Reset questionnaire?",
        "This replaces your current answers and any edits to the brief. It cannot be undone.",
        useDemo ? "Load demo" : "Reset")) return;
  for (const id of Object.keys(answers)) delete answers[id];
  brief = undefined;
  isDemo = useDemo;
  if (isDemo) Object.assign(answers, demo);
  show(0);
}

drawTerrain();
try {
  const response = await fetch("/questionnaire.json");
  if (!response.ok) throw Error("Form unavailable");
  ({ sections, soul } = await response.json());
  steps.forEach(([label], i) => {
    const button = document.createElement("button");
    button.innerHTML = `<span class="number" aria-hidden="true"></span><span class="navLabel">${label}</span>${i === 4 ? icon("right") : ""}`;
    button.onclick = () => show(i);
    $("nav").append(button);
  });
  $("#demo").disabled = $("#reset").disabled = false;
  $("#demo").onclick = () => start(true);
  $("#reset").onclick = () => start(false);
  show(0, true);
} catch {
  $("#content").textContent = "Could not load the questionnaire. Check the local server and reload the page.";
}
