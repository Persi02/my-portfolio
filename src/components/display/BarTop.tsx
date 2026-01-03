import Link from "next/link";
import HeaderHideOnScroll from "../animation/HeaderHideOnScroll";
import { ModeToggle } from "../toggle-provider";

import { Github, Mail, MessageCircle } from "lucide-react";

const Bartop = () => {
  return (
    <HeaderHideOnScroll>
      <div className="flex  w-full justify-end ">
        <div className="flex items-center justify-end gap-3 bg-card p-3 border-b rounded-b-sm border-x">
          <a href="https://wa.me/261346810380" target="_blank">
            <MessageCircle className="size-6 text-primary" />
          </a>
          <a href="https://github.com/Persi02" target="_blank">
            <Github className="size-6 text-primary" />
          </a>
          <ModeToggle />
        </div>
      </div>
    </HeaderHideOnScroll>
  );
};

export default Bartop;
