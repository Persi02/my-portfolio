import Image from "next/image";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import Link from "next/link";
import ScrollFadeIn from "../animation/ScrollFadeIn";

type Props = {
  techno: {
    name: string;
  }[];
  title: string;
  description: string;
  image: string;
  link: string;
};

const CardProject: React.FC<Props> = ({
  techno,
  title,
  description,
  image,
  link,
}) => {
  return (
    <ScrollFadeIn>
      <Card className="h-full pb-18">
        <CardHeader>
          <div className="flex flex-col gap-3">
            <CardTitle className="text-primary uppercase space-y-1.5 ">
              {title}
            </CardTitle>
            <CardDescription className="">
              {description}
              <span className="flex flex-wrap gap-2 mt-2">
                {techno.map((item) => (
                  <Badge key={item.name}>{item.name}</Badge>
                ))}
              </span>
            </CardDescription>
          </div>
          <CardAction className="">
            <Image
              src={image}
              alt="avatar"
              width={100}
              height={100}
              className="rounded-sm h-full w-full object-cover"
            />
          </CardAction>
        </CardHeader>
        <CardFooter className="border-t absolute bottom-4">
          <Link href={link} target="_blank">
            <Button className="border-primary" variant={"outline"} size={"sm"}>
              Voir le projet
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </ScrollFadeIn>
  );
};

export default CardProject;
