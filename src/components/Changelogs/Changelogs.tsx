import type { ReactNode } from "react";
import { Anchor, Paper, Title, Typography } from "@mantine/core";
import content from "../../../CHANGELOG.md?raw";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownComponents: Components = {
  h1: () => null,
  h2: ({ children }) => (
    <Title
      order={3}
      fz={{ base: 18, sm: 22 }}
      mt={"lg"}
      mb={"xs"}
      pb={"xs"}
      className={"border-b border-gray-300"}
    >
      {children}
    </Title>
  ),
  h3: ({ children }) => (
    <Title order={4} fz={"md"} c={"dimmed"} mt={"md"} mb={"xs"}>
      {children}
    </Title>
  ),
  ul: ({ children }) => <ul className={"list-disc"}>{children}</ul>,
  a: ({ href, children }) => (
    <Anchor href={href} target={"_blank"} rel={"noreferrer"} inherit>
      {children}
    </Anchor>
  ),
};

export default function Changelogs(): ReactNode {
  return (
    <div className={"flex flex-col items-center justify-center gap-2 px-4"}>
      <Title order={2} ta={"center"} mt={"xl"} mb={"md"}>
        Changelogs
      </Title>

      <Paper
        withBorder
        shadow={"sm"}
        radius={"md"}
        px={{ base: "md", sm: "xl" }}
        pb={"md"}
        mb={"xl"}
        w={"100%"}
        maw={800}
      >
        <Typography className={"wrap-anywhere"}>
          <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {content}
          </Markdown>
        </Typography>
      </Paper>
    </div>
  );
}
