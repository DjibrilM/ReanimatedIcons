"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { ForwardedRef } from "react";
import type { MotionIconHandle, PlayOptions } from "../lib/types";

export function useMotionIconControl(
  ref: ForwardedRef<MotionIconHandle>,
  props: {
    active: boolean;
    replayKey: number;
    fromColor: string;
    toColor: string;
  }
) {
  const [override, setOverride] = useState<{
    base: boolean;
    value: boolean;
  } | null>(null);
  const [internalReplay, setInternalReplay] = useState(0);
  const [fromColorOverride, setFromColorOverride] = useState<
    string | undefined
  >(undefined);
  const [toColorOverride, setToColorOverride] = useState<string | undefined>(
    undefined
  );

  const isActive =
    override !== null && override.base === props.active
      ? override.value
      : props.active;

  const activeRef = useRef(isActive);
  const basePropRef = useRef(props.active);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    activeRef.current = isActive;
    basePropRef.current = props.active;
  }, [isActive, props.active]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useImperativeHandle(
    ref,
    () => ({
      play(options?: PlayOptions) {
        clearTimer();
        const nextActive = options?.active ?? true;
        if (options?.fromColor !== undefined) {
          setFromColorOverride(options.fromColor);
        }
        const nextTo = options?.toColor ?? options?.color;
        if (nextTo !== undefined) {
          setToColorOverride(nextTo);
        }
        activeRef.current = nextActive;
        setOverride({ base: basePropRef.current, value: nextActive });
        setInternalReplay((k) => k + 1);

        if (options?.resetAfterMs && options.resetAfterMs > 0) {
          timerRef.current = window.setTimeout(() => {
            activeRef.current = false;
            setOverride({ base: basePropRef.current, value: false });
            setFromColorOverride(undefined);
            setToColorOverride(undefined);
            timerRef.current = null;
          }, options.resetAfterMs);
        }
      },
      reset() {
        clearTimer();
        activeRef.current = false;
        setOverride({ base: basePropRef.current, value: false });
        setFromColorOverride(undefined);
        setToColorOverride(undefined);
      },
      toggle(force?: boolean) {
        clearTimer();
        const nextActive =
          typeof force === "boolean" ? force : !activeRef.current;
        activeRef.current = nextActive;
        setOverride({ base: basePropRef.current, value: nextActive });
        setInternalReplay((k) => k + 1);
      },
      isActive() {
        return activeRef.current;
      },
    }),
    []
  );

  return {
    isActive,
    keyCount: props.replayKey + internalReplay,
    resolvedFromColor: fromColorOverride ?? props.fromColor,
    resolvedToColor: toColorOverride ?? props.toColor,
  };
}
