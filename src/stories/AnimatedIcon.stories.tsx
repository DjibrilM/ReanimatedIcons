import React, { useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { LikeSupport5 } from "../components/icons/LikeSupport5";
import type { MotionIconHandle, MotionIconProps } from "../lib/types";

const meta: Meta<typeof LikeSupport5> = {
  title: "Motions/LikeSupport5",
  component: LikeSupport5,
  args: {
    active: false,
    size: 40,
    color: "#EE3B41",
    inactiveColor: "#8E8E93",
  },
  argTypes: {
    color: { control: "color" },
    inactiveColor: { control: "color" },
    size: { control: { type: "range", min: 16, max: 96, step: 2 } },
  },
};

export default meta;
type Story = StoryObj<typeof LikeSupport5>;

function InteractiveHeartDemo(args: MotionIconProps) {
  const iconRef = useRef<MotionIconHandle>(null);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <LikeSupport5 ref={iconRef} {...args} />
      <button
        type="button"
        onClick={() => iconRef.current?.toggle()}
        style={{
          padding: "10px 16px",
          borderRadius: 999,
          border: "none",
          background: "#181818",
          color: "#fff",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Toggle
      </button>
      <button
        type="button"
        onClick={() => iconRef.current?.play({ resetAfterMs: 1200 })}
        style={{
          padding: "10px 16px",
          borderRadius: 999,
          border: "none",
          background: "#F8F8F8",
          color: "#181818",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Play (auto-reset)
      </button>
    </div>
  );
}

export const Interactive: Story = {
  render: (args) => <InteractiveHeartDemo {...args} />,
};
