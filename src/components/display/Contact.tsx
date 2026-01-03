"use client";
import { Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { z } from "zod";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { messageFetch } from "@/utils/customFetch";
import { toast } from "sonner";

type Props = {
  classname: "mobile" | "desktop";
};
const schema = z.object({
  name: z.string().min(2, "Le nom doit avoir au moins 2 caractères"),
  email: z.string().refine((value) => {
    return value.includes("@") && value.includes(".");
  }, "Email non valide"),
  message: z.string().min(6, "Le message doit avoir au moins 6 caractères"),
});
type FormValue = z.infer<typeof schema>;

const Contact: React.FC<Props> = ({ classname }) => {
  const [isloading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValue>({ resolver: zodResolver(schema) });
  const onSubmit = async (data: FormValue) => {
    setIsLoading(true);
    try {
      await messageFetch.post("/", data);
      toast.success("Message envoyé");
      scroll(0, 0);
      reset();
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
      toast.error("Message non envoyé");
    }
  };
  return (
    <div
      className={`gap-4 flex-col w-full items-center ${
        classname === "mobile" ? "flex md:hidden" : "hidden md:flex"
      }`}
    >
      <h2>Me contacter</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-4"
      >
        <Input placeholder="Votre Email" {...register("email")} />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
        <Input placeholder="Votre Nom" {...register("name")} />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
        <Input placeholder="Votre Message" {...register("message")} />
        {errors.message && (
          <p className="text-red-500 text-sm">{errors.message.message}</p>
        )}
        <Button type="submit" variant="secondary">
          {isloading ? "Envoi en cours..." : "Envoyer"}
        </Button>
      </form>
      <p>ou</p>
      <div className="flex gap-4">
        <a href="https://wa.me/261346810380" target="_blank">
          <MessageCircle size={20} className="text-primary" />
        </a>
        <a href="tel:+261346810380" target="_blank">
          <Phone size={20} className="text-primary" />
        </a>
        <a
          href="https://www.linkedin.com/in/hernjaka-andriamananandro-b72122284/"
          target="_blank"
        >
          <Linkedin size={20} className="text-primary" />
        </a>
      </div>
      <h2 className="text-2xl font-bold flex gap-2 self-start pb-8 pl-4">
        Persi
        <span className="bg-secondary h-4 w-4 rounded-full self-end"></span>
      </h2>
    </div>
  );
};

export default Contact;
