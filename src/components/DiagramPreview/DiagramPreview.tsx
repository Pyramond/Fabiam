import { useDiagram } from "../../context/DiagramContext.tsx";
import {
  ActionIcon,
  Button,
  NumberInput,
  TextInput,
  Tooltip,
} from "@mantine/core";
import { ArcherContainer, ArcherElement } from "react-archer";
import LeftIcon from "../../assets/icons/left.svg?react";
import RightIcon from "../../assets/icons/right.svg?react";
import BinIcon from "../../assets/icons/bin.svg?react";
import DownIcon from "../../assets/icons/down.svg?react";
import ParameterBtn from "./components/ParameterBtn.tsx";
import PositionMove from "./components/PositionMove.tsx";
import InOutBlock from "./components/InOutBlock.tsx";

export default function DiagramPreview() {
  const {
    steps,
    updateStepLabel,
    removeStep,
    toggleInNode,
    toggleOutNode,
    enableDays,
    updateDay,
    applyDayToFollowing,
  } = useDiagram();

  return (
    <div className={"w-full overflow-x-auto"}>
      <ArcherContainer className={"w-full md:w-fit mx-auto my-6 px-2 md:my-10"}>
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={
              "grid grid-cols-[minmax(0,1fr)_12rem_minmax(0,1fr)] md:grid-cols-[11rem_15rem_11rem] items-center gap-2 md:gap-5 mb-15"
            }
          >
            <div>
              {" "}
              <InOutBlock step={step} side={"in"} />{" "}
            </div>

            <ArcherElement
              id={step.id}
              relations={
                index < steps.length - 1
                  ? [{ targetId: steps[index + 1].id }]
                  : []
              }
            >
              <div
                className={`w-48 md:w-60 flex flex-col justify-center gap-2 rounded-xl border border-t-4 bg-white p-3 shadow-sm ${
                  step.kind === "primary"
                    ? "border-blue-200 border-t-blue-600"
                    : "border-neutral-200 border-t-neutral-400"
                }`}
              >
                <div className={"flex flex-row justify-between"}>
                  <PositionMove index={index} />
                  <ParameterBtn id={step.id} />
                </div>

                <TextInput
                  variant="unstyled"
                  value={step.label}
                  onChange={(event) =>
                    updateStepLabel(step.id, event.currentTarget.value)
                  }
                  size={"lg"}
                  styles={{ input: { textAlign: "center" } }}
                  id={"tour-target-2"}
                />
                <div
                  className={"flex flex-col sm:flex-row gap-1 w-full"}
                  id={"tour-target-3"}
                >
                  <Button
                    variant={"light"}
                    className={"flex-1"}
                    onClick={() => toggleInNode(step.id)}
                    leftSection={<LeftIcon width={20} height={20} />}
                  >
                    Entrée
                  </Button>
                  <Button
                    variant={"light"}
                    className={"flex-1"}
                    onClick={() => toggleOutNode(step.id)}
                    rightSection={<RightIcon width={20} height={20} />}
                  >
                    Sortie
                  </Button>
                </div>
                <Button
                  variant={"light"}
                  color={"red"}
                  onClick={() => removeStep(step.id)}
                  leftSection={<BinIcon width={20} height={20} />}
                  id={"tour-target-6"}
                >
                  Supprimer
                </Button>
                {enableDays && (
                  <div
                    className={"flex flex-row items-center gap-1 self-center"}
                  >
                    <NumberInput
                      size={"xs"}
                      min={0}
                      allowDecimal={false}
                      placeholder={"Jour"}
                      leftSection={<span className={"text-xs"}>J</span>}
                      value={step.day ?? ""}
                      onChange={(value) =>
                        updateDay(
                          step.id,
                          typeof value === "number" ? value : undefined,
                        )
                      }
                      className={"w-20"}
                    />
                    {index < steps.length - 1 && (
                      <Tooltip label={"Appliquer aux blocs suivants"}>
                        <ActionIcon
                          variant={"light"}
                          size={"md"}
                          onClick={() => applyDayToFollowing(step.id)}
                          aria-label={"Appliquer le jour aux blocs suivants"}
                        >
                          <DownIcon width={16} height={16} />
                        </ActionIcon>
                      </Tooltip>
                    )}
                  </div>
                )}
              </div>
            </ArcherElement>

            <div>
              {" "}
              <InOutBlock step={step} side={"out"} />{" "}
            </div>
          </div>
        ))}
      </ArcherContainer>
    </div>
  );
}
