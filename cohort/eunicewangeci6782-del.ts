
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Eunice Wangeci",
  location: "Garissa, Kenya",
  goals: [
    "Learn TypeScript",
    "Become a full-stack software engineer",
    "Build real-world applications"
  ],
  githubUrl: "https://github.com/eunicewangeci6782-del"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
// This function introduces a cohort member.