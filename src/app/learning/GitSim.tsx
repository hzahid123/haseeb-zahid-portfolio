"use client";
import { useMemo, useRef, useState } from "react";

type Commit = { id: string; msg: string; parents: string[]; branch: string };
type Cmd = { cmd: string; cat: string; what: string; when: string; run?: string };

const COMMANDS: Cmd[] = [
  { cmd: "git init", cat: "Start", what: "Creates a new .git repository in the current folder.", when: "Starting a brand-new project locally.", run: "git init" },
  { cmd: "git clone <url>", cat: "Start", what: "Copies a remote repository, its history and branches to your machine.", when: "Joining an existing project.", run: "git clone" },
  { cmd: "git status", cat: "Everyday", what: "Shows modified, staged and untracked files, plus the current branch.", when: "Before almost every commit — always check first.", run: "git status" },
  { cmd: "git add .", cat: "Everyday", what: "Stages changes into the index, ready for the next commit.", when: "After editing files you want to save.", run: "git add ." },
  { cmd: 'git commit -m "message"', cat: "Everyday", what: "Saves staged changes as a permanent snapshot with a message.", when: "One logical change is complete and works.", run: 'git commit -m "Add feature"' },
  { cmd: "git diff", cat: "Everyday", what: "Shows line-by-line changes not yet staged.", when: "Reviewing your own work before staging.", run: "git diff" },
  { cmd: "git log --oneline --graph", cat: "Everyday", what: "Shows commit history as a graph of branches and merges.", when: "Understanding how the project got here.", run: "git log" },
  { cmd: "git branch", cat: "Branches", what: "Lists branches; the star marks where HEAD points.", when: "Checking where you are before switching.", run: "git branch" },
  { cmd: "git checkout -b feature", cat: "Branches", what: "Creates a new branch and switches HEAD to it.", when: "Starting a feature without touching main.", run: "git checkout -b feature" },
  { cmd: "git checkout main", cat: "Branches", what: "Switches HEAD and your working files to another branch.", when: "Moving between lines of work.", run: "git checkout main" },
  { cmd: "git merge feature", cat: "Branches", what: "Brings another branch into the current one, creating a merge commit if histories diverged.", when: "Feature is finished and reviewed.", run: "git merge feature" },
  { cmd: "git rebase main", cat: "Branches", what: "Replays your branch commits on top of main for a straight, linear history.", when: "Cleaning up a feature branch before merging. Never rebase shared history.", run: "git rebase main" },
  { cmd: "git branch -d feature", cat: "Branches", what: "Deletes a branch pointer after it is merged. Commits stay in history.", when: "Cleaning up finished work.", run: "git branch -d feature" },
  { cmd: "git stash", cat: "Undo & Save", what: "Shelves uncommitted changes so your working tree becomes clean.", when: "Urgent bug on main while mid-feature.", run: "git stash" },
  { cmd: "git stash pop", cat: "Undo & Save", what: "Restores the most recent stashed changes and removes the stash.", when: "Back to your interrupted work.", run: "git stash pop" },
  { cmd: "git reset --soft HEAD~1", cat: "Undo & Save", what: "Moves the branch back one commit but keeps changes staged.", when: "Fixing a commit message or splitting a commit.", run: "git reset --soft HEAD~1" },
  { cmd: "git reset --hard HEAD~1", cat: "Undo & Save", what: "Moves the branch back and discards working changes. Destructive.", when: "You truly want that work gone. Careful.", run: "git reset --hard HEAD~1" },
  { cmd: "git revert HEAD", cat: "Undo & Save", what: "Creates a new commit that undoes a previous commit. History is preserved.", when: "Undoing something already pushed/shared.", run: "git revert HEAD" },
  { cmd: "git cherry-pick <hash>", cat: "Undo & Save", what: "Copies one specific commit onto your current branch.", when: "Taking a single fix from another branch.", run: "git cherry-pick" },
  { cmd: "git remote add origin <url>", cat: "Remote", what: "Links your local repo to a remote server like GitHub.", when: "First time publishing a local project.", run: "git remote add origin" },
  { cmd: "git push -u origin main", cat: "Remote", what: "Uploads your commits and sets upstream tracking.", when: "Sharing finished commits with the team.", run: "git push" },
  { cmd: "git pull", cat: "Remote", what: "Fetches remote commits and merges them into your branch.", when: "Before starting work, to get teammates' changes.", run: "git pull" },
  { cmd: "git fetch", cat: "Remote", what: "Downloads remote commits without merging — safe to inspect first.", when: "Checking what changed before integrating.", run: "git fetch" },
  { cmd: "git tag v1.0.0", cat: "Remote", what: "Marks a commit as a release point that never moves.", when: "Shipping a version.", run: "git tag v1.0.0" },
];

let counter = 3;
const nid = () => "c" + counter++;
const seed = (): Commit[] => [
  { id: "c1", msg: "Initial commit", parents: [], branch: "main" },
  { id: "c2", msg: "Add home page", parents: ["c1"], branch: "main" },
];

export default function GitSim() {
  const [commits, setCommits] = useState<Commit[]>(seed);
  const [branches, setBranches] = useState<Record<string, string>>({ main: "c2" });
  const [head, setHead] = useState("main");
  const [working, setWorking] = useState(false);
  const [staged, setStaged] = useState(false);
  const [stashes, setStashes] = useState(0);
  const [remote, setRemote] = useState<string | null>(null);
  const [tags, setTags] = useState<Record<string, string>>({});
  const [log, setLog] = useState<string[]>(["$ git status", "On branch main — working tree clean. Edit a file, then add and commit."]);
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<Cmd>(COMMANDS[4]);
  const [query, setQuery] = useState("");
  const termRef = useRef<HTMLDivElement>(null);

  const say = (lines: string[]) => setLog((l) => [...l.slice(-60), ...lines]);
  const tip = branches[head];
  const byId = useMemo(() => Object.fromEntries(commits.map((c) => [c.id, c])), [commits]);
  const ancestors = (id?: string, seen = new Set<string>()): Set<string> => {
    if (!id || seen.has(id) || !byId[id]) return seen;
    seen.add(id); byId[id].parents.forEach((p) => ancestors(p, seen)); return seen;
  };

  function addCommit(msg: string, parents: string[], branch = head) {
    const id = nid();
    setCommits((c) => [...c, { id, msg, parents, branch }]);
    setBranches((b) => ({ ...b, [branch]: id }));
    return id;
  }

  function run(raw: string) {
    const cmd = raw.trim().replace(/\s+/g, " ");
    if (!cmd) return;
    say(["$ " + cmd]);
    const low = cmd.toLowerCase();
    if (low === "git init" || low.startsWith("git clone")) {
      counter = 3; setCommits(seed()); setBranches({ main: "c2" }); setHead("main");
      setWorking(false); setStaged(false); setStashes(0); setRemote(low.startsWith("git clone") ? "c2" : null); setTags({});
      say([low === "git init" ? "Initialized empty Git repository in .git/ — fresh simulator with 2 starter commits on main." : "Cloned repository. origin/main is set, HEAD -> main."]);
    } else if (low === "git status") {
      say([`On branch ${head}. HEAD -> ${tip}.`, staged ? "Changes to be committed: app.ts (staged)" : working ? "Changes not staged: app.ts (modified)" : "Working tree clean.", remote ? (remote === tip ? "Your branch is up to date with origin." : "Your branch and origin have diverged / local is ahead.") : "No remote yet — try: git remote add origin"]);
    } else if (low.startsWith("git add")) {
      if (!working && !staged) say(["Nothing to stage. Click 'Edit a file' first, then git add ."]);
      else { setStaged(true); setWorking(false); say(["Staged app.ts into the index. Now: git commit -m \"your message\""]); }
    } else if (low.startsWith("git commit")) {
      if (!staged) say(["Nothing staged. Run git add . first — Git commits the index, not your folder."]);
      else {
        const m = cmd.match(/-m\s+"([^"]+)"/)?.[1] || cmd.match(/-m\s+'([^']+)'/)?.[1] || "Update app";
        const id = addCommit(m, [tip]); setStaged(false);
        say([`[${head} ${id}] ${m}`, "Snapshot saved. HEAD moved to the new commit."]);
      }
    } else if (low === "git diff") {
      say([working ? "- old line\n+ new line   (app.ts, not staged)" : "No unstaged changes. Edit a file to see a diff."]);
    } else if (low.startsWith("git log")) {
      say([...commits].reverse().map((c) => `* ${c.id} (${c.branch}) ${c.msg}`));
    } else if (low === "git branch") {
      say(Object.keys(branches).map((b) => (b === head ? "* " : "  ") + b + " -> " + branches[b]));
    } else if (low.startsWith("git checkout -b") || low.startsWith("git switch -c")) {
      const name = cmd.split(" ").pop()!;
      if (branches[name]) say([`Branch '${name}' already exists. git checkout ${name}`]);
      else { setBranches((b) => ({ ...b, [name]: tip })); setHead(name); say([`Switched to a new branch '${name}'. HEAD -> ${name}, same commit ${tip}. A branch is just a movable pointer.`]); }
    } else if (low.startsWith("git checkout") || low.startsWith("git switch")) {
      const name = cmd.split(" ").pop()!;
      if (!branches[name]) say([`No branch '${name}'. Create it: git checkout -b ${name}`]);
      else { setHead(name); say([`Switched to branch '${name}'. HEAD -> ${name} (${branches[name]}). Working files now match that snapshot.`]); }
    } else if (low.startsWith("git merge")) {
      const name = cmd.split(" ").pop()!;
      if (!branches[name]) say([`No branch '${name}' to merge.`]);
      else if (name === head) say(["Already on that branch — nothing to merge."]);
      else if (ancestors(tip).has(branches[name])) say(["Already up to date."]);
      else if (ancestors(branches[name]).has(tip)) {
        setBranches((b) => ({ ...b, [head]: branches[name] }));
        say([`Fast-forward: ${head} pointer moved to ${branches[name]}. No merge commit needed.`]);
      } else {
        const id = addCommit(`Merge branch '${name}'`, [tip, branches[name]]);
        say([`Merge made by the 'ort' strategy. New merge commit ${id} has TWO parents: ${tip} and ${branches[name]}.`]);
      }
    } else if (low.startsWith("git rebase")) {
      const name = cmd.split(" ").pop()!;
      if (!branches[name]) say([`No branch '${name}'.`]);
      else if (name === head) say(["Rebasing onto yourself does nothing. Checkout feature, then git rebase main."]);
      else {
        const mine = commits.filter((c) => ancestors(tip).has(c.id) && !ancestors(branches[name]).has(c.id) && c.parents.length < 2);
        if (!mine.length) say(["Nothing to replay — your branch has no unique commits."]);
        else {
          let parent = branches[name]; const fresh: Commit[] = [];
          mine.forEach((c) => { const id = nid(); fresh.push({ id, msg: c.msg + " (rebased)", parents: [parent], branch: head }); parent = id; });
          setCommits((c) => [...c, ...fresh]); setBranches((b) => ({ ...b, [head]: parent }));
          say([`Replayed ${mine.length} commit(s) on top of ${name}. New hashes, straight line. Old commits remain in reflog.`]);
        }
      }
    } else if (low.startsWith("git branch -d")) {
      const name = cmd.split(" ").pop()!;
      if (name === head) say(["Cannot delete the branch you are on. Checkout main first."]);
      else if (!branches[name]) say([`No branch '${name}'.`]);
      else { const b = { ...branches }; delete b[name]; setBranches(b); say([`Deleted branch ${name}. Only the pointer is gone; merged commits stay.`]); }
    } else if (low === "git stash") {
      if (!working && !staged) say(["No local changes to save. Edit a file first."]);
      else { setStashes((s) => s + 1); setWorking(false); setStaged(false); say(["Saved working directory to stash. Tree is clean — switch branches safely."]); }
    } else if (low === "git stash pop") {
      if (!stashes) say(["No stash entries found."]);
      else { setStashes((s) => s - 1); setWorking(true); say(["Restored stashed changes to your working tree."]); }
    } else if (low.startsWith("git reset")) {
      const parent = byId[tip]?.parents[0];
      if (!parent) say(["No parent commit to reset to."]);
      else {
        setBranches((b) => ({ ...b, [head]: parent }));
        if (low.includes("--hard")) { setWorking(false); setStaged(false); say([`HEAD is now at ${parent}. Working changes discarded (--hard).`]); }
        else if (low.includes("--soft")) { setStaged(true); say([`HEAD is now at ${parent}. Changes kept STAGED (--soft) — commit again when ready.`]); }
        else { setWorking(true); setStaged(false); say([`HEAD is now at ${parent}. Changes kept in working tree, unstaged.`]); }
      }
    } else if (low.startsWith("git revert")) {
      const id = addCommit(`Revert "${byId[tip]?.msg}"`, [tip]);
      say([`Created revert commit ${id}. History preserved — safe for shared branches.`]);
    } else if (low.startsWith("git cherry-pick")) {
      const target = cmd.split(" ").pop()!;
      const src = byId[target] || commits.filter((c) => !ancestors(tip).has(c.id)).pop();
      if (!src) say(["Give a hash, e.g. git cherry-pick c3 — or create a commit on another branch first."]);
      else { const id = addCommit(src.msg + " (cherry-picked)", [tip]); say([`Copied ${src.id} onto ${head} as ${id}. Same change, new hash.`]); }
    } else if (low.startsWith("git remote add")) {
      setRemote(remote ?? "none"); say(["origin added: https://github.com/hzahid123/project.git — now git push -u origin main"]);
    } else if (low.startsWith("git push")) {
      setRemote(tip); say([`Pushed ${head} -> origin/${head}. Remote now at ${tip}.`]);
    } else if (low === "git fetch") {
      say([remote ? "Fetched origin. Nothing merged — inspect, then git pull or git merge." : "No remote. git remote add origin first."]);
    } else if (low === "git pull") {
      if (!remote || remote === "none") say(["No remote commits. Add origin and push first, or a teammate must push."]);
      else {
        const id = nid();
        setCommits((c) => [...c, { id, msg: "Teammate: fix header", parents: [remote], branch: "origin" }]);
        setRemote(id);
        if (ancestors(id).has(tip) || tip === remote) { setBranches((b) => ({ ...b, [head]: id })); say([`Fast-forwarded ${head} to ${id} (teammate's commit).`]); }
        else { const mid = nid(); setCommits((c) => [...c, { id: mid, msg: "Merge origin/" + head, parents: [tip, id], branch: head }]); setBranches((b) => ({ ...b, [head]: mid })); say([`Pulled teammate commit ${id} and merged: ${mid} has two parents.`]); }
      }
    } else if (low.startsWith("git tag")) {
      const name = cmd.split(" ").pop()!;
      setTags((t) => ({ ...t, [name]: tip })); say([`Tag ${name} -> ${tip}. Tags never move; branches do.`]);
    } else {
      say(["Simulator does not know that yet. Try: status, add, commit, checkout -b feature, merge, rebase, stash, reset, revert, push, pull."]);
    }
    setTimeout(() => termRef.current?.scrollTo({ top: 99999 }), 50);
  }

  const lanes = useMemo(() => {
    const names = [...new Set(commits.map((c) => c.branch))];
    return Object.fromEntries(names.map((n, i) => [n, 46 + i * 74]));
  }, [commits]);
  const pos = (c: Commit, i: number) => ({ x: lanes[c.branch] ?? 46, y: 34 + (commits.length - 1 - i) * 52 });
  const height = Math.max(180, 60 + commits.length * 52);
  const filtered = COMMANDS.filter((c) => (c.cmd + c.cat + c.what).toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="git-sim">
      <div className="sim-grid">
        <section className="sim-panel">
          <div className="sim-head"><span>● ● ●</span><b>Terminal — type a command or click one below</b></div>
          <div className="term" ref={termRef}>
            {log.map((l, i) => <pre key={i} className={l.startsWith("$") ? "cmdline" : ""}>{l}</pre>)}
          </div>
          <form className="term-form" onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }}>
            <span>$</span>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder='git commit -m "Add login"' aria-label="Git command" />
            <button type="submit">Run</button>
          </form>
          <div className="sim-actions">
            <button onClick={() => { setWorking(true); say(["✎ Edited app.ts — working tree is now dirty. git status"] ); }}>✎ Edit a file</button>
            <button onClick={() => run("git add .")}>git add .</button>
            <button onClick={() => run('git commit -m "Update app"')}>git commit</button>
            <button onClick={() => run("git status")}>git status</button>
            <button onClick={() => run("git init")}>Reset simulator</button>
          </div>
          <div className="areas">
            <div className={working ? "area dirty" : "area"}><b>Working Tree</b><span>{working ? "app.ts modified" : "clean"}</span></div>
            <div className="arrow">git add →</div>
            <div className={staged ? "area dirty" : "area"}><b>Index / Staging</b><span>{staged ? "app.ts staged" : "empty"}</span></div>
            <div className="arrow">git commit →</div>
            <div className="area"><b>Repository · HEAD</b><span>{head} → {tip}{stashes ? ` · stash ×${stashes}` : ""}</span></div>
          </div>
        </section>

        <section className="sim-panel graph-panel">
          <div className="sim-head"><b>Commit graph — live behavior</b></div>
          <svg viewBox={`0 0 560 ${height}`} className="graph" role="img" aria-label="Git commit graph">
            {commits.map((c, i) => c.parents.map((p) => {
              const pi = commits.findIndex((x) => x.id === p); if (pi < 0) return null;
              const a = pos(c, i), b = pos(commits[pi], pi);
              return <path key={c.id + p} d={`M ${a.x} ${a.y} C ${a.x} ${(a.y + b.y) / 2}, ${b.x} ${(a.y + b.y) / 2}, ${b.x} ${b.y}`} fill="none" stroke={c.parents.length > 1 ? "#f59e0b" : "#2e8bc0"} strokeWidth="3" />;
            }))}
            {commits.map((c, i) => {
              const p = pos(c, i);
              const labels = Object.entries(branches).filter(([, v]) => v === c.id).map(([k]) => k);
              const tagLabels = Object.entries(tags).filter(([, v]) => v === c.id).map(([k]) => "🏷 " + k);
              return (
                <g key={c.id}>
                  <circle cx={p.x} cy={p.y} r="13" fill={labels.includes(head) ? "#f59e0b" : "#0b4f8c"} stroke="#fff" strokeWidth="3" />
                  <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="9" fill="#fff" fontWeight="800">{c.id}</text>
                  <text x={p.x + 22} y={p.y - 2} fontSize="13" fontWeight="700" fill="#0a1c30">{c.msg}</text>
                  <text x={p.x + 22} y={p.y + 15} fontSize="11" fill="#54708c">
                    {[...labels.map((l) => (l === head ? "HEAD → " : "") + l), ...tagLabels, ...(remote === c.id ? ["origin"] : [])].join("  ·  ")}
                  </text>
                </g>
              );
            })}
          </svg>
          <p className="graph-note">Orange = HEAD branch tip or a merge commit (two parents). Try: edit → add → commit → checkout -b feature → commit → checkout main → commit → merge feature.</p>
        </section>
      </div>

      <section className="cmd-lib">
        <div className="cmd-lib-head">
          <h3>Command library — click a command, read it, run it live</h3>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search commands…" aria-label="Search commands" />
        </div>
        <div className="cmd-detail">
          <code>{selected.cmd}</code>
          <p><b>What it does:</b> {selected.what}</p>
          <p><b>When to use:</b> {selected.when}</p>
          {selected.run && <button className="btn btn-small" onClick={() => run(selected.run!)}>▶ Run in simulator</button>}
        </div>
        <div className="cmd-grid">
          {filtered.map((c) => (
            <button key={c.cmd} className={selected.cmd === c.cmd ? "cmd-card active" : "cmd-card"} onClick={() => setSelected(c)}>
              <span>{c.cat}</span><code>{c.cmd}</code>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
