import EducationItem from "./EducationItem";
import { educationList } from "../data/education";

export default function Education() {
  return (
    <section id="education">
      <div className="md:container md:mx-auto">
        <div className="px-4 py-6 md:py-10 md:px-0">
          <h2 className="text-center md:text-left mb-4">Education</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educationList.map((education) => (
              <EducationItem education={education} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
