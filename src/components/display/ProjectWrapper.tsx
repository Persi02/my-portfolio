import CardProject from "./CardProject";

const projet = [
  {
    techno: [
      {
        name: "React",
      },
      {
        name: "shadcn UI",
      },
      {
        name: "Express js",
      },
    ],
    title: "Quincaillerie",
    description: "Site vitrine E-commerce fait avec",
    image: "/quincaillerie.jpg",
    link: "https://quincaillerie-seven.vercel.app/",
  },
  {
    techno: [
      {
        name: "React.js",
      },
      {
        name: "shadcn UI",
      },
      {
        name: "axios",
      },
    ],
    title: "Platforme de Blog/Actualités",
    description:
      "Site blog pour distribuer des actualités concernant les missions spatiales",
    image: "/alphaspace.jpeg",
    link: "https://alpha-space-tau.vercel.app/",
  },
  {
    techno: [
      {
        name: "Next.js",
      },
      {
        name: "shadcn UI",
      },
      {
        name: "postgresql",
      },
      {
        name: "Prisma",
      },
    ],
    title: "Gestion de plaintes",
    description: "Application web gestion de plaintes",
    image: "/gestion-plaintes.jpeg",
    link: "https://gestion-plainte.vercel.app/",
  },
];

const ProjectWrapper = () => {
  return (
    <div className="">
      <h2 className="text-xl font-bold mb-4">MES DERNIERS PROJETS</h2>
      <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {projet.map((item) => (
          <CardProject key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
};

export default ProjectWrapper;
