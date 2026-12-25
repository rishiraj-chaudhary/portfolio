import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Journey } from "@/components/Journey";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { ProblemSolving } from "@/components/ProblemSolving";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero /><About /><Journey /><Skills /><Projects /><Experience /><ProblemSolving /><GitHubActivity /><Contact />
      </main>
    </>
  );
}
