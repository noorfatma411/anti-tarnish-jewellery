import React from "react";
import { Layers, Square, RectangleHorizontal, Maximize } from "lucide-react";

// Basic icon placeholder SVGs matching the types
export const WindshieldIcon = () => <Layers size={14} className="mr-2" />;
export const SideGlassIcon = () => <Square size={14} className="mr-2" />;
export const RearGlassIcon = () => <RectangleHorizontal size={14} className="mr-2" />;
export const QuarterGlassIcon = () => <Maximize size={14} className="mr-2" />;

export const glassTypes = [
  { id: "all", label: "All Types", icon: null },
  {
    id: "windshield",
    label: "Windshield",
    icon: <WindshieldIcon />,
  },
  { id: "door", label: "Door Glass", icon: <SideGlassIcon /> },
  {
    id: "backscreen",
    label: "Backscreen",
    icon: <RearGlassIcon />,
  },
  {
    id: "quarter",
    label: "Quarter Glass",
    icon: <QuarterGlassIcon />,
  },
];
