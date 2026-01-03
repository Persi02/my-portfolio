import FadeIn from "@/components/animation/FadeIn";
import AboutMe from "@/components/display/AboutMe";
import Contact from "@/components/display/Contact";
import Header from "@/components/display/Header";
import ProjectWrapper from "@/components/display/ProjectWrapper";
import TechnologyWrapper from "@/components/display/TechnologyWrapper";

const Home = () => {
  return (
    <main className="flex flex-col md:flex-row gap-6 mb-4 grow ">
      <FadeIn className="w-full md:w-2xl" x={-10}>
        <Header />
      </FadeIn>
      <div className="w-full flex flex-col">
        <FadeIn className="w-full flex flex-col gap-6 pt-12" x={10}>
          <h1 className="text-3xl font-bold text-primary  ">
            Bienvenue sur mon portfolio
          </h1>
          <h2 className=" text-2xl mb-2 ">CONSTRUIRE LE WEB DE VOTRE RÊVE</h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Interface Utilisateur Fluide,Reactive & Responsive
          </p>
          <AboutMe />
          <ProjectWrapper />
          <TechnologyWrapper />
        </FadeIn>
        <Contact classname="mobile" />
      </div>
    </main>
  );
};

export default Home;
