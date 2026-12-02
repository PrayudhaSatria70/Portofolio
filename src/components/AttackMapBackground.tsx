"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  attackMapHubs,
  buildAttackArcPath,
  pickAttackDuration,
  pickRandomAttackPair,
  pickSpawnDelay,
  projectHub,
} from "@/data/attackMapHubs";
import {
  pickRandomSnippet,
  type FloatingSnippetCategory,
} from "@/data/floatingSnippets";

type AttackDirection = "red-to-blue" | "blue-to-red";

type ActiveAttack = {
  id: string;
  attackerId: string;
  sourceId: string;
  direction: AttackDirection;
  stroke: string;
  packet: string;
  startColor: string;
  endColor: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  d: string;
  duration: number;
};

const ATTACK_HOLD_MS = 220;

type FloatingItem = {
  id: string;
  text: string;
  category: FloatingSnippetCategory;
  left: number;
  top: number;
  driftX: number;
  duration: number;
  fontSize: number;
};

const MAX_ACTIVE_ATTACKS = 5;
const MAX_FLOATING = 6;
const FLOAT_SPAWN_MS = 2200;

const ATTACKER_COLOR = "#ef4444";
const SOURCE_COLOR = "#3b82f6";

type EdgeZone = "left" | "right" | "top" | "bottom";

function pickEdgePosition() {
  const zoneRoll = Math.random();
  const zone: EdgeZone =
    zoneRoll < 0.38 ? "left" : zoneRoll < 0.76 ? "right" : zoneRoll < 0.88 ? "top" : "bottom";

  switch (zone) {
    case "left":
      return { left: 2 + Math.random() * 10, top: 8 + Math.random() * 78 };
    case "right":
      return { left: 88 + Math.random() * 10, top: 8 + Math.random() * 78 };
    case "top":
      return { left: 14 + Math.random() * 72, top: 4 + Math.random() * 10 };
    case "bottom":
      return { left: 14 + Math.random() * 72, top: 86 + Math.random() * 8 };
  }
}

function createAttack(): ActiveAttack {
  const { from: hubA, to: hubB } = pickRandomAttackPair();
  const direction: AttackDirection = Math.random() > 0.5 ? "red-to-blue" : "blue-to-red";

  // red-to-blue: attacker(red) -> source(blue)
  // blue-to-red: source(blue) -> attacker(red) on a different pair/path
  const attacker = direction === "red-to-blue" ? hubA : hubB;
  const source = direction === "red-to-blue" ? hubB : hubA;
  const from = direction === "red-to-blue" ? attacker : source;
  const to = direction === "red-to-blue" ? source : attacker;
  const startColor = direction === "red-to-blue" ? ATTACKER_COLOR : SOURCE_COLOR;
  const endColor = direction === "red-to-blue" ? SOURCE_COLOR : ATTACKER_COLOR;
  const fromPoint = projectHub(from.lat, from.lon);
  const toPoint = projectHub(to.lat, to.lon);

  return {
    id: `${direction}-${from.id}-${to.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    attackerId: attacker.id,
    sourceId: source.id,
    direction,
    stroke: startColor,
    packet: startColor,
    startColor,
    endColor,
    fromX: fromPoint.x,
    fromY: fromPoint.y,
    toX: toPoint.x,
    toY: toPoint.y,
    d: buildAttackArcPath(fromPoint, toPoint),
    duration: pickAttackDuration(),
  };
}

function createFloatingItem(): FloatingItem {
  const snippet = pickRandomSnippet();
  const position = pickEdgePosition();
  return {
    id: `float-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text: snippet.text,
    category: snippet.category,
    left: position.left,
    top: position.top,
    driftX: (Math.random() - 0.5) * 36,
    duration: 9 + Math.random() * 5,
    fontSize: 11 + Math.random() * 2.5,
  };
}

export function AttackMapBackground() {
  const reduceMotion = useReducedMotion();
  const [attacks, setAttacks] = useState<ActiveAttack[]>([]);
  const [floatingItems, setFloatingItems] = useState<FloatingItem[]>([]);

  const hubs = useMemo(() => attackMapHubs, []);

  const roleByHubId = useMemo(() => {
    const map = new Map<string, "attacker" | "source" | "both">();
    for (const attack of attacks) {
      const existingAttacker = map.get(attack.attackerId);
      const existingSource = map.get(attack.sourceId);
      map.set(
        attack.attackerId,
        existingAttacker === "source" || existingAttacker === "both" ? "both" : "attacker",
      );
      map.set(
        attack.sourceId,
        existingSource === "attacker" || existingSource === "both" ? "both" : "source",
      );
    }
    return map;
  }, [attacks]);

  useEffect(() => {
    if (reduceMotion) {
      setAttacks([]);
      return;
    }

    setAttacks([createAttack(), createAttack()]);

    let cancelled = false;
    let timeoutId = 0;

    const scheduleNext = () => {
      timeoutId = window.setTimeout(() => {
        if (cancelled) return;
        setAttacks((prev) => {
          const next = [...prev, createAttack()];
          return next.slice(-MAX_ACTIVE_ATTACKS);
        });
        scheduleNext();
      }, pickSpawnDelay());
    };

    scheduleNext();

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      setFloatingItems([]);
      return;
    }

    setFloatingItems([
      createFloatingItem(),
      createFloatingItem(),
      createFloatingItem(),
    ]);

    const timer = window.setInterval(() => {
      setFloatingItems((prev) => {
        const next = [...prev, createFloatingItem()];
        return next.slice(-MAX_FLOATING);
      });
    }, FLOAT_SPAWN_MS);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(100,116,139,0.14),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(69,10,10,0.16),_transparent_45%),linear-gradient(180deg,#05080f_0%,#07101c_55%,#05080f_100%)]" />
      <div className="map-grid absolute inset-0 opacity-25" />
      <div className="scanline absolute inset-0 opacity-25" />

      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence>
          {!reduceMotion
            ? floatingItems.map((item) => (
                <motion.span
                  key={item.id}
                  className={`floating-snippet floating-snippet--${item.category}`}
                  style={{
                    left: `${item.left}%`,
                    top: `${item.top}%`,
                    fontSize: `${item.fontSize}px`,
                  }}
                  initial={{ opacity: 0, y: 12, x: 0 }}
                  animate={{
                    opacity: [0, 0.46, 0.38, 0],
                    y: -70,
                    x: item.driftX,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: item.duration, ease: "linear" }}
                  onAnimationComplete={() => {
                    setFloatingItems((prev) => prev.filter((entry) => entry.id !== item.id));
                  }}
                >
                  {item.text}
                </motion.span>
              ))
            : null}
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-3">
        <div className="world-map-frame relative w-[min(96vw,1600px)] aspect-video">
          <svg
            className="h-full w-full"
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            preserveAspectRatio="xMidYMid meet"
          >
            <image
              href="/maps/world-outline.svg"
              x="0"
              y="0"
              width={MAP_WIDTH}
              height={MAP_HEIGHT}
              opacity="1"
              className="world-map-image"
            />

            <AnimatePresence>
              {!reduceMotion
                ? attacks.map((attack) => (
                    <g key={attack.id}>
                      {/* Start + target POI markers stay lit for the full flight */}
                      <circle
                        cx={attack.fromX}
                        cy={attack.fromY}
                        r="5"
                        fill={attack.startColor}
                        stroke={attack.startColor}
                        strokeWidth="1.2"
                        opacity="0.95"
                      />
                      <circle
                        cx={attack.fromX}
                        cy={attack.fromY}
                        r="9"
                        fill="none"
                        stroke={attack.startColor}
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                      <circle
                        cx={attack.toX}
                        cy={attack.toY}
                        r="5"
                        fill={attack.endColor}
                        stroke={attack.endColor}
                        strokeWidth="1.2"
                        opacity="0.95"
                      />
                      <circle
                        cx={attack.toX}
                        cy={attack.toY}
                        r="9"
                        fill="none"
                        stroke={attack.endColor}
                        strokeWidth="1.2"
                        opacity="0.7"
                      />

                      <motion.path
                        d={attack.d}
                        className={
                          attack.direction === "red-to-blue"
                            ? "attack-arc attack-arc--red"
                            : "attack-arc attack-arc--blue"
                        }
                        fill="none"
                        stroke={attack.stroke}
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          pathLength: { duration: attack.duration, ease: "linear" },
                          opacity: { duration: 0.15 },
                        }}
                        onAnimationComplete={() => {
                          window.setTimeout(() => {
                            setAttacks((prev) => prev.filter((item) => item.id !== attack.id));
                          }, ATTACK_HOLD_MS);
                        }}
                      />
                      <circle r="3.8" fill={attack.packet} className="attack-packet">
                        <animateMotion
                          dur={`${attack.duration}s`}
                          path={attack.d}
                          fill="freeze"
                          calcMode="linear"
                        />
                        <animate
                          attributeName="opacity"
                          values="0;1;1;1;0"
                          keyTimes="0;0.05;0.92;0.98;1"
                          dur={`${attack.duration + ATTACK_HOLD_MS / 1000}s`}
                          fill="freeze"
                        />
                      </circle>
                    </g>
                  ))
                : null}
            </AnimatePresence>

            {hubs.map((hub, index) => {
              const role = roleByHubId.get(hub.id);
              const isAttacker = role === "attacker" || role === "both";
              const isSource = role === "source" || role === "both";
              const active = Boolean(role);
              const both = role === "both";
              const { x, y } = projectHub(hub.lat, hub.lon);

              return (
                <g
                  key={hub.id}
                  className={
                    both
                      ? "attack-hub-both"
                      : isAttacker
                        ? "attack-hub-attacker"
                        : isSource
                          ? "attack-hub-source"
                          : "attack-hub"
                  }
                >
                  {both ? (
                    <>
                      <circle
                        cx={x}
                        cy={y}
                        r={9}
                        fill="none"
                        stroke={SOURCE_COLOR}
                        strokeWidth="1.6"
                        className={reduceMotion ? undefined : "animate-pulse-node"}
                        style={{ animationDelay: `${index * 0.12}s` }}
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={5.5}
                        fill="none"
                        stroke={ATTACKER_COLOR}
                        strokeWidth="1.6"
                      />
                      <circle cx={x} cy={y} r={2.8} fill={ATTACKER_COLOR} />
                    </>
                  ) : (
                    <>
                      <circle
                        cx={x}
                        cy={y}
                        r={active ? 8 : 4.5}
                        fill="none"
                        stroke={
                          isAttacker
                            ? ATTACKER_COLOR
                            : isSource
                              ? SOURCE_COLOR
                              : "rgba(148,163,184,0.35)"
                        }
                        strokeWidth={active ? 1.4 : 0.9}
                        className={reduceMotion || !active ? undefined : "animate-pulse-node"}
                        style={{ animationDelay: `${index * 0.12}s` }}
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={active ? 3.2 : 1.8}
                        fill={
                          isAttacker
                            ? ATTACKER_COLOR
                            : isSource
                              ? SOURCE_COLOR
                              : "rgba(148,163,184,0.55)"
                        }
                      />
                    </>
                  )}
                  <text
                    x={x + 7}
                    y={y - 7}
                    className="city-label"
                    fill={active ? "rgba(226,232,240,0.9)" : "rgba(148,163,184,0.55)"}
                  >
                    {hub.label}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="pointer-events-none absolute right-3 bottom-3 flex flex-wrap gap-3 rounded-md border border-white/10 bg-black/35 px-3 py-1.5 font-mono text-[10px] tracking-wide text-slate-200 backdrop-blur-sm md:text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
              Attacker IP
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#3b82f6]" />
              Source IP
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
