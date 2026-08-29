import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@AFK-Assassin",
    icon: Icons.gitHub,
    link: "https://github.com/AFK-Assassin",
  },
  {
    name: "LinkedIn",
    username: "Zunaid Mullick",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/zunaid-mullick-a9b9a6305",
  },
  {
    name: "Gmail",
    username: "zunaidmullick.engineer",
    icon: Icons.gmail,
    link: "https://mail.google.com/mail/?view=cm&fs=1&to=zunaidmullick.engineer@gmail.com",
  },
];

