import Education from "./Education";
import Experience from "./Experience";
import Skills from "./Skills";

export default function Resume() {
  return (
    <div className="page-x space-y-28 pb-28 md:space-y-44 md:pb-44">
      <Experience />
      <Skills />
      <Education />
    </div>
  );
}
