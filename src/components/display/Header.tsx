import Image from "next/image";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Linkedin, Mail, Phone } from "lucide-react";
import Contact from "./Contact";

const Header = () => {
  return (
    <div className="md:h-screen w-full block md:sticky top-0 z-50  ">
      <header className=" rounded-sm w-full bg-card  h-full p-4 rounded-t-full pt-28">
        <Image
          src="/profile.png"
          alt="avatar"
          width={200}
          height={200}
          className="mx-auto rounded-full"
        />
        <div className="flex flex-col items-center gap-4 mt-4">
          <h2 className="text-2xl font-bold text-primary">
            ANDRIAMANANANDRO Herinjaka
          </h2>
          <p className="text-xl ">
            Developpeur Web Fullstack – <Badge>Express</Badge> <Badge>Next.js</Badge>{" "}
            <Badge>React</Badge> <Badge>Tailwind CSS</Badge>
          </p>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            je suis un jeune passionné de développement web qui cherche à créer
            des expériences utilisateurs exceptionnelles et des interfaces
            utilisateur intuitives.
          </p>
          <Contact classname="desktop" />
        </div>
      </header>
    </div>
  );
};

export default Header;
