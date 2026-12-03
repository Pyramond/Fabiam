import type { ReactNode } from "react";
import StackDisplay from "../StackDisplay/StackDisplay.tsx";
import { Title, Text } from "@mantine/core";

export default function Sources(): ReactNode {
  return (
    <div className={"flex flex-col items-center justify-center gap-2"}>
      <Title order={2} ta={"center"} mt={"xl"} mb={"md"}>
        Sources
      </Title>

      <Text ta={"center"} px={"md"}>
        Bibliothèques, outils et ressources graphiques utilisés par Fabiam
      </Text>

      <StackDisplay />

      <div>
        <Text>
          Icônes:{" "}
          <a className={"text-blue-600 underline"} href="https://svgrepo.com">
            www.svgrepo.com
          </a>
        </Text>
        <Text>
          Logos:{" "}
          <a className={"text-blue-600 underline"} href="https://svgl.app">
            www.svgl.app
          </a>
        </Text>
      </div>
    </div>
  );
}
