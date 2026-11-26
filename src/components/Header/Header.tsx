import type { ReactNode } from "react";
import { Title, ActionIcon } from "@mantine/core";
import GithubLogo from "../../assets/logos/github.svg?react";
import AboutIcon from "../../assets/icons/about.svg?react";
import { useNavigate } from "react-router";

export default function Header(): ReactNode {
  const navigate = useNavigate();

  return (
    <header className={"flex flex-row justify-between w-full"}>
      <ActionIcon
        variant={"transparent"}
        size={"xl"}
        onClick={() => window.open("https://github.com/Pyramond/Fabiam")}
      >
        <GithubLogo width={32} height={32} fill={"black"} />
      </ActionIcon>

      <Title onClick={() => navigate("/")} className={"hover:cursor-pointer"}>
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
