import type { ReactNode } from "react";
import { Title, ActionIcon } from "@mantine/core";
import GithubLogo from "../../assets/logos/github.svg?react";
import AboutIcon from "../../assets/icons/about.svg?react";
import { useNavigate } from "react-router";

export default function Header(): ReactNode {
  const navigate = useNavigate();

  return (
    <header
      className={"flex flex-row items-center justify-between w-full gap-2 px-2"}
    >
      <ActionIcon
        variant={"transparent"}
        size={"xl"}
        onClick={() => window.open("https://github.com/Pyramond/Fabiam")}
      >
        <GithubLogo width={32} height={32} fill={"black"} />
      </ActionIcon>

      <Title
        onClick={() => navigate("/")}
        className={"hover:cursor-pointer"}
        ta={"center"}
        fz={{ base: 22, sm: 34 }}
      >
        Diagramme de fabrication
      </Title>

      <ActionIcon
        variant={"transparent"}
        size={"xl"}
        onClick={() => navigate("/about")}
      >
        <AboutIcon width={32} height={32} fill={"black"} />
      </ActionIcon>
    </header>
  );
}
