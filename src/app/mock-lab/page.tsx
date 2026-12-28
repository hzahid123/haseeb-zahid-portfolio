import Tilt from "@/components/Tilt";

export const metadata = { title: "MockLab — Mock Interviews by Haseeb Zahid" };

const tracks = [
  ["Frontend", "HTML, CSS, JavaScript, Angular and React interview questions with live problem solving."],
  ["Backend", "C#, ASP.NET Core, APIs and architecture questions asked in real .NET interviews."],
  ["DSA", "Data structures and algorithms practice with complexity discussion."],
  ["OOP", "Object-oriented concepts, SOLID principles and design patterns."],
  ["Database", "SQL queries, joins, indexing and database design questions."],
  ["Behavioral", "HR and behavioral rounds: how to present your experience with confidence."],
] as const;

export default function MockLabPage() {
  return (
    <section style={{ paddingTop: 160 }}>
      <div className="wrap">
        <div className="sec-head center">
          <span className="eyebrow">Side Work</span>
          <h2>MockLab — <span className="grad-text">Mock Interviews</span></h2>
          <p>
            My side work alongside development: realistic mock interviews for fresh graduates and job switchers,
            PKR 2,000 per session including written feedback and a study roadmap.
          </p>
        </div>
        <div className="grid grid-3">
          {tracks.map(([name, desc]) => (
            <Tilt key={name}>
              <article className="card">
                <div className="icon" aria-hidden>🎤</div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </article>
            </Tilt>
          ))}
        </div>
        <div className="banner" style={{ marginTop: 56 }}>
          <h2>Book your mock interview — PKR 2,000 / session</h2>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative", zIndex: 1 }}>
            <a className="btn" href="https://mocklab-haseeb.vercel.app" target="_blank" rel="noopener noreferrer">Visit MockLab Website</a>
            <a className="btn btn-ghost" href="https://wa.me/923044756078?text=Hi%20Haseeb%2C%20I%20want%20to%20book%20a%20mock%20interview." target="_blank" rel="noopener noreferrer">Book on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
