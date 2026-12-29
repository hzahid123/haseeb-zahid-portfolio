import type { Metadata } from "next";
import "./learning.css";
import GitSim from "./GitSim";

export const metadata: Metadata = {
  title: "Learning — Git, Live & Visual | Haseeb Zahid",
  description: "Learn Git by doing: run commands in a live simulator and watch the commit graph, branches, HEAD and staging area react. Architecture explained simply.",
};

const topics = [
  ["Git", "Live", true],
  ["OOP", "Soon", false],
  ["DSA", "Soon", false],
  ["ASP.NET Core", "Soon", false],
  ["Angular", "Soon", false],
  ["SQL Server", "Soon", false],
  ["System Design", "Soon", false],
] as const;

const arch = [
  ["Working Tree", "Your actual files on disk. Editing happens here. Git does not save anything until you stage and commit."],
  ["Index (Staging Area)", "A draft of your next commit. git add copies file versions here, so you choose exactly what goes into each snapshot."],
  ["HEAD", "A pointer to where you are now — usually the current branch. Commit, checkout and reset all move HEAD or the branch it points to."],
  ["Blob", "The content of one file, stored by its hash. Same content anywhere in history is stored only once."],
  ["Tree", "A folder snapshot: names pointing to blobs and other trees. Every commit points to one root tree."],
  ["Commit", "A snapshot with author, message, timestamp, a tree, and parent commit(s). Merge commits have two parents."],
  ["Branch & Tag", "A branch is a movable pointer to a commit. A tag is a fixed label, used for releases like v1.0.0."],
  [".git folder", "The whole repository: objects/ (blobs, trees, commits), refs/ (branches and tags), HEAD, and config. Delete it and history is gone."],
];

export default function LearningPage() {
  return (
    <div className="learn">
      <aside className="learn-side">
        <span className="eyebrow">Learning</span>
        <h2>Learn by doing</h2>
        <p>One topic at a time, live and visual. New topics are added here as they are built.</p>
        <nav aria-label="Learning topics">
          {topics.map(([name, badge, active]) => (
            <button key={name} className={`topic ${active ? "active" : "soon"}`} disabled={!active} aria-current={active ? "page" : undefined}>
              {name}<small>{badge}</small>
            </button>
          ))}
        </nav>
      </aside>

      <div className="learn-main">
        <span className="eyebrow">Topic 01 · Version Control</span>
        <h1>Git — run it, <span className="grad-text">watch it move</span></h1>
        <p className="lead">
          This is a simulated live Git. Type real commands or click them, and watch the commit graph,
          branches, HEAD and the staging area react — exactly the mental model you need in real projects.
          Start: <b>Edit a file → git add . → git commit</b>, then make a branch and merge it.
        </p>

        <GitSim />

        <section className="arch">
          <h2>How Git works inside — the architecture</h2>
          <p>
            Git is not saving differences between files. Every commit is a full snapshot of your project,
            stored as small objects addressed by hash. Branches cost almost nothing because they are just
            pointers to commits — that is why Git branching feels instant.
          </p>
          <div className="flow" aria-label="Git data flow">
            <span>Working Tree</span>→<span>git add</span>→<span>Index</span>→<span>git commit</span>→<span>Repository (HEAD)</span>→<span>git push</span>→<span>Remote</span>
          </div>
          <div className="arch-grid">
            {arch.map(([title, body]) => (
              <article className="arch-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            Rule of thumb: <code>revert</code> for shared history, <code>reset</code> for your own unpushed commits,
            <code> rebase</code> to tidy your own branch, <code>merge</code> to join finished work. When unsure, run
            <code> git status</code> — it tells you where you are and what to do next.
          </p>
        </section>
      </div>
    </div>
  );
}
