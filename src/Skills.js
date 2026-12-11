import Skill from "./Skill";

const arrLanguages = ["HTML", "CSS", "JavaScript", "TypeScript"];

const arrFrameworkLibraries = ["Next JS", "React JS", "Tailwind CSS", "PostgreSQL"];

const arrOtherSkills = ["Claude Code", "Git and GitHub", "Vercel"];

export default function Skills({ currentScreen }) {
  return (
    <div
      id="skills"
      className={`box gap-6 ${currentScreen === "skills" ? `active-box` : ``}`}
    >
      <h1>Current Skills</h1>
      <div className="box-skills flex gap-4">
        <ul className="box-languages">
          {arrLanguages.map((language) => (
            <Skill skill={language} />
          ))}
        </ul>
        <ul className="box-frameworks">
          {arrFrameworkLibraries.map((skill) => (
            <Skill skill={skill} />
          ))}
        </ul>
        <ul>
          {arrOtherSkills.map((skill) => (
            <Skill skill={skill} />
          ))}
        </ul>
      </div>
    </div>
  );
}
