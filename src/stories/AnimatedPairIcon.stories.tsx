import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AnimatedPairIcon } from "../components/AnimatedPairIcon";
import { ICON_PAIRS } from "../lib/icon-pairs";

const meta: Meta<typeof AnimatedPairIcon> = {
  title: "Components/AnimatedPairIcon",
  component: AnimatedPairIcon,
  args: {
    pair: ICON_PAIRS[0],
    toggled: false,
    iconStyle: "solid",
    size: 40,
    color: "#181818",
  },
  argTypes: {
    color: { control: "color" },
    size: { control: { type: "range", min: 16, max: 96, step: 2 } },
  },
};

export default meta;
type Story = StoryObj<typeof AnimatedPairIcon>;

function InteractivePairDemo(
  args: React.ComponentProps<typeof AnimatedPairIcon>
) {
  const [toggled, setToggled] = useState(args.toggled ?? false);
  return (
    <button
      type="button"
      onClick={() => setToggled((v) => !v)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "16px 20px",
        borderRadius: 20,
        border: "none",
        background: "#F8F8F8",
        cursor: "pointer",
        fontFamily: "sans-serif",
        fontWeight: 600,
      }}
    >
      <AnimatedPairIcon {...args} toggled={toggled} />
      <span>{toggled ? args.pair.to.label : args.pair.from.label}</span>
    </button>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractivePairDemo {...args} />,
};
