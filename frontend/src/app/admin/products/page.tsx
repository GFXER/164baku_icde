"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePersistedState } from "@/hooks/usePersistedState";

type ProductType = "RIM" | "DECAL" | "DIORAMA";

interface Product {
  id: string;
  sku: string;
  name: string;
  technicalSpecs?: string;
  type: ProductType;
  inventory: number;
  maxInventory: number;
  price: number;
  aiScore: number;
  status: "Active" | "Draft" | "Low Stock";
  color: string;
  spokeCount?: number;
}

const initialProducts: Product[] = [
  // 42 Custom Rim Products mapped perfectly to $8.00 USD constraint
  {
    id: "TM-01",
    sku: "RIM-TM01",
    name: "AMG Monoblock",
    technicalSpecs: "Silver 5-spoke with thick, rounded spokes.",
    type: "RIM",
    inventory: 45,
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.94,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 5,
  },
  {
    id: "TM-02",
    sku: "RIM-TM02",
    name: "Multi-Spoke Modern",
    technicalSpecs: "Concentric multi-spoke design with a flat face.",
    type: "RIM",
    inventory: 18, // Triggers Needs List
    maxInventory: 120,
    price: 8.0,
    aiScore: 0.88,
    status: "Low Stock",
    color: "#d4d4d8",
    spokeCount: 12,
  },
  {
    id: "TM-03",
    sku: "RIM-TM03",
    name: "Black Race Mesh",
    technicalSpecs: "Dense black mesh pattern with a subtle outer lip.",
    type: "RIM",
    inventory: 90,
    maxInventory: 200,
    price: 8.0,
    aiScore: 0.95,
    status: "Active",
    color: "#18181b",
    spokeCount: 16,
  },
  {
    id: "TM-04",
    sku: "RIM-TM04",
    name: "Gold Drift Mesh",
    technicalSpecs: "Gold cross-spoke pattern with a deep-dish profile.",
    type: "RIM",
    inventory: 12, // Triggers Needs List
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.97,
    status: "Low Stock",
    color: "#eab308",
    spokeCount: 10,
  },
  {
    id: "TM-05",
    sku: "RIM-TM05",
    name: "Alpina Turbine",
    technicalSpecs: "Silver multi-spoke \"turbine\" with thin radiating fins.",
    type: "RIM",
    inventory: 60,
    maxInventory: 160,
    price: 8.0,
    aiScore: 0.91,
    status: "Active",
    color: "#f4f4f5",
    spokeCount: 20,
  },
  {
    id: "TM-06",
    sku: "RIM-TM06",
    name: "BBS E88 Style",
    technicalSpecs: "Silver cross-spoke mesh with a stepped outer lip.",
    type: "RIM",
    inventory: 110,
    maxInventory: 200,
    price: 8.0,
    aiScore: 0.96,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 14,
  },
  {
    id: "TM-07",
    sku: "RIM-TM07",
    name: "Alfa Romeo \"Clover\"",
    technicalSpecs: "Silver wheel with five distinct circular cutouts.",
    type: "RIM",
    inventory: 35,
    maxInventory: 100,
    price: 8.0,
    aiScore: 0.85,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 5,
  },
  {
    id: "TM-08",
    sku: "RIM-TM08",
    name: "Y-Spoke Mesh",
    technicalSpecs: "Modern split-spoke design in gold or silver finishes.",
    type: "RIM",
    inventory: 75,
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.89,
    status: "Active",
    color: "#fbbf24",
    spokeCount: 10,
  },
  {
    id: "TM-09",
    sku: "RIM-TM09",
    name: "Advan Tri-spoke",
    technicalSpecs: "3-spoke design shown in a gold finish.",
    type: "RIM",
    inventory: 22, // Triggers Needs List
    maxInventory: 100,
    price: 8.0,
    aiScore: 0.93,
    status: "Low Stock",
    color: "#f59e0b",
    spokeCount: 3,
  },
  {
    id: "TM-10",
    sku: "RIM-TM10",
    name: "5-Spoke Stealth",
    technicalSpecs: "Matte black 5-spoke wheel with thick, flat edges.",
    type: "RIM",
    inventory: 85,
    maxInventory: 180,
    price: 8.0,
    aiScore: 0.90,
    status: "Active",
    color: "#27272a",
    spokeCount: 5,
  },
  {
    id: "TM-11",
    sku: "RIM-TM11",
    name: "TE37 Concave",
    technicalSpecs: "Classic 6-spoke concave design in gold or silver.",
    type: "RIM",
    inventory: 5, // Triggers Needs List
    maxInventory: 200,
    price: 8.0,
    aiScore: 0.99,
    status: "Low Stock",
    color: "#eab308",
    spokeCount: 6,
  },
  {
    id: "TM-12",
    sku: "RIM-TM12",
    name: "Luxury Multi-spoke",
    technicalSpecs: "Flat, broad multi-spoke design for executive vehicles.",
    type: "RIM",
    inventory: 50,
    maxInventory: 120,
    price: 8.0,
    aiScore: 0.82,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 15,
  },
  {
    id: "TM-13",
    sku: "RIM-TM13",
    name: "BBS RS Mesh",
    technicalSpecs: "Intricate cross-mesh pattern in silver and gold.",
    type: "RIM",
    inventory: 140,
    maxInventory: 250,
    price: 8.0,
    aiScore: 0.98,
    status: "Active",
    color: "#fde047",
    spokeCount: 16,
  },
  {
    id: "TM-14",
    sku: "RIM-TM14",
    name: "Steelie / Moon Cap",
    technicalSpecs: "Solid face design with a smooth, domed center.",
    type: "RIM",
    inventory: 40,
    maxInventory: 100,
    price: 8.0,
    aiScore: 0.76,
    status: "Active",
    color: "#71717a",
    spokeCount: 12,
  },
  {
    id: "TM-15",
    sku: "RIM-TM15",
    name: "Enkei RPF1 Style",
    technicalSpecs: "White split 6-spoke racing wheel.",
    type: "RIM",
    inventory: 95,
    maxInventory: 180,
    price: 8.0,
    aiScore: 0.96,
    status: "Active",
    color: "#ffffff",
    spokeCount: 12,
  },
  {
    id: "TM-16",
    sku: "RIM-TM16",
    name: "Custom \"Heart\"",
    technicalSpecs: "Floral/heart cutout pattern in purple and silver.",
    type: "RIM",
    inventory: 15, // Triggers Needs List
    maxInventory: 80,
    price: 8.0,
    aiScore: 0.89,
    status: "Low Stock",
    color: "#c084fc",
    spokeCount: 8,
  },
  {
    id: "TM-17",
    sku: "RIM-TM17",
    name: "Star Spoke",
    technicalSpecs: "Sharp-edged silver 5-spoke star design.",
    type: "RIM",
    inventory: 65,
    maxInventory: 140,
    price: 8.0,
    aiScore: 0.84,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 5,
  },
  {
    id: "TM-18",
    sku: "RIM-TM18",
    name: "Hex Mesh",
    technicalSpecs: "Silver wheel with hexagonal interlocking pattern.",
    type: "RIM",
    inventory: 80,
    maxInventory: 160,
    price: 8.0,
    aiScore: 0.87,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 12,
  },
  {
    id: "TM-19",
    sku: "RIM-TM19",
    name: "V-Spoke Modern",
    technicalSpecs: "Silver split V-spoke with a flat face.",
    type: "RIM",
    inventory: 55,
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.90,
    status: "Active",
    color: "#f4f4f5",
    spokeCount: 10,
  },
  {
    id: "TM-20",
    sku: "RIM-TM20",
    name: "Black Mesh Race",
    technicalSpecs: "High-density black multi-spoke mesh.",
    type: "RIM",
    inventory: 105,
    maxInventory: 200,
    price: 8.0,
    aiScore: 0.94,
    status: "Active",
    color: "#18181b",
    spokeCount: 18,
  },
  {
    id: "TM-21",
    sku: "RIM-TM21",
    name: "Fin Style",
    technicalSpecs: "Silver multi-spoke with uniform thin fins.",
    type: "RIM",
    inventory: 70,
    maxInventory: 140,
    price: 8.0,
    aiScore: 0.86,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 20,
  },
  {
    id: "TM-22",
    sku: "RIM-TM22",
    name: "Split 5-Spoke",
    technicalSpecs: "Silver 5-spoke with a central channel in each spoke.",
    type: "RIM",
    inventory: 25, // Triggers Needs List
    maxInventory: 120,
    price: 8.0,
    aiScore: 0.88,
    status: "Low Stock",
    color: "#d4d4d8",
    spokeCount: 10,
  },
  {
    id: "TM-23",
    sku: "RIM-TM23",
    name: "7-Spoke OEM+",
    technicalSpecs: "Silver 7-spoke design with tapered edges.",
    type: "RIM",
    inventory: 60,
    maxInventory: 130,
    price: 8.0,
    aiScore: 0.83,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 7,
  },
  {
    id: "TM-24",
    sku: "RIM-TM24",
    name: "Black Star",
    technicalSpecs: "Deep black 5-spoke star with a matte finish.",
    type: "RIM",
    inventory: 90,
    maxInventory: 180,
    price: 8.0,
    aiScore: 0.91,
    status: "Active",
    color: "#09090b",
    spokeCount: 5,
  },
  {
    id: "TM-25",
    sku: "RIM-TM25",
    name: "Retro Basketweave",
    technicalSpecs: "Silver intricate mesh with a vintage deep dish.",
    type: "RIM",
    inventory: 115,
    maxInventory: 200,
    price: 8.0,
    aiScore: 0.95,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 16,
  },
  {
    id: "TM-26",
    sku: "RIM-TM26",
    name: "Chrome Multi-spoke",
    technicalSpecs: "Highly reflective silver split-spoke design.",
    type: "RIM",
    inventory: 45,
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.93,
    status: "Active",
    color: "#f8fafc",
    spokeCount: 14,
  },
  {
    id: "TM-27",
    sku: "RIM-TM27",
    name: "Tight Fin",
    technicalSpecs: "Multi-spoke wheel with high fin density.",
    type: "RIM",
    inventory: 85,
    maxInventory: 170,
    price: 8.0,
    aiScore: 0.89,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 24,
  },
  {
    id: "TM-28",
    sku: "RIM-TM28",
    name: "Large 5-Spoke",
    technicalSpecs: "Broad, flat silver 5-spoke design.",
    type: "RIM",
    inventory: 75,
    maxInventory: 160,
    price: 8.0,
    aiScore: 0.85,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 5,
  },
  {
    id: "TM-29",
    sku: "RIM-TM29",
    name: "Layered V-Spoke",
    technicalSpecs: "Silver layered V-pattern with high textural detail.",
    type: "RIM",
    inventory: 65,
    maxInventory: 140,
    price: 8.0,
    aiScore: 0.92,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 10,
  },
  {
    id: "TM-30",
    sku: "RIM-TM30",
    name: "Fat 5-Spoke",
    technicalSpecs: "Thick silver 5-spoke with rounded triangular cutouts.",
    type: "RIM",
    inventory: 14, // Triggers Needs List
    maxInventory: 100,
    price: 8.0,
    aiScore: 0.87,
    status: "Low Stock",
    color: "#d4d4d8",
    spokeCount: 5,
  },
  {
    id: "TM-31",
    sku: "RIM-TM31",
    name: "BBS Gold Mesh",
    technicalSpecs: "Gold mesh center with a polished silver lip.",
    type: "RIM",
    inventory: 130,
    maxInventory: 220,
    price: 8.0,
    aiScore: 0.97,
    status: "Active",
    color: "#eab308",
    spokeCount: 16,
  },
  {
    id: "TM-32",
    sku: "RIM-TM32",
    name: "BBS Silver Mesh",
    technicalSpecs: "Silver mesh center with a deep polished lip.",
    type: "RIM",
    inventory: 150,
    maxInventory: 250,
    price: 8.0,
    aiScore: 0.96,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 16,
  },
  {
    id: "TM-33",
    sku: "RIM-TM33",
    name: "BBS Black Mesh",
    technicalSpecs: "Black mesh center with a polished silver lip.",
    type: "RIM",
    inventory: 100,
    maxInventory: 180,
    price: 8.0,
    aiScore: 0.95,
    status: "Active",
    color: "#18181b",
    spokeCount: 16,
  },
  {
    id: "TM-34",
    sku: "RIM-TM34",
    name: "Rotiform Monoblock",
    technicalSpecs: "Solid silver face with small circular accent holes.",
    type: "RIM",
    inventory: 50,
    maxInventory: 120,
    price: 8.0,
    aiScore: 0.88,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 8,
  },
  {
    id: "TM-35",
    sku: "RIM-TM35",
    name: "Work Meister S1",
    technicalSpecs: "Black 5-spoke with rounded triangle cutouts.",
    type: "RIM",
    inventory: 10, // Triggers Needs List
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.99,
    status: "Low Stock",
    color: "#27272a",
    spokeCount: 5,
  },
  {
    id: "TM-36",
    sku: "RIM-TM36",
    name: "Classic Mesh",
    technicalSpecs: "Traditional silver mesh with a standard lip.",
    type: "RIM",
    inventory: 120,
    maxInventory: 200,
    price: 8.0,
    aiScore: 0.93,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 16,
  },
  {
    id: "TM-37",
    sku: "RIM-TM37",
    name: "Black Concave",
    technicalSpecs: "Deep concave 5-spoke design in all black.",
    type: "RIM",
    inventory: 85,
    maxInventory: 160,
    price: 8.0,
    aiScore: 0.94,
    status: "Active",
    color: "#09090b",
    spokeCount: 5,
  },
  {
    id: "TM-38",
    sku: "RIM-TM38",
    name: "Work Equip 01",
    technicalSpecs: "4-spoke star with decorative perimeter bolts.",
    type: "RIM",
    inventory: 40,
    maxInventory: 100,
    price: 8.0,
    aiScore: 0.96,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 4,
  },
  {
    id: "TM-39",
    sku: "RIM-TM39",
    name: "Hexagon Honeycomb",
    technicalSpecs: "Detailed silver hexagonal \"honeycomb\" mesh.",
    type: "RIM",
    inventory: 70,
    maxInventory: 140,
    price: 8.0,
    aiScore: 0.91,
    status: "Active",
    color: "#e4e4e7",
    spokeCount: 12,
  },
  {
    id: "TM-40",
    sku: "RIM-TM40",
    name: "Retro Star",
    technicalSpecs: "5-spoke silver star with a prominent deep dish.",
    type: "RIM",
    inventory: 55,
    maxInventory: 130,
    price: 8.0,
    aiScore: 0.89,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 5,
  },
  {
    id: "TM-41",
    sku: "RIM-TM41",
    name: "Deep 5-Spoke",
    technicalSpecs: "Silver 5-spoke design with a severe offset/dish.",
    type: "RIM",
    inventory: 9, // Triggers Needs List
    maxInventory: 100,
    price: 8.0,
    aiScore: 0.92,
    status: "Low Stock",
    color: "#e4e4e7",
    spokeCount: 5,
  },
  {
    id: "TM-42",
    sku: "RIM-TM42",
    name: "Star with Rivets",
    technicalSpecs: "5-spoke star face with a bolted silver lip.",
    type: "RIM",
    inventory: 65,
    maxInventory: 150,
    price: 8.0,
    aiScore: 0.90,
    status: "Active",
    color: "#d4d4d8",
    spokeCount: 5,
  },

  // Coexisting Premium Waterslide Decals mapped perfectly to $5.00 USD constraint
  {
    id: "DCL-01",
    sku: "DCL-KYOTO",
    name: "Midnight Kyoto A4 Waterslide Set",
    technicalSpecs: "Ultra-thin custom reactive solvent prints for JDM applications.",
    type: "DECAL",
    inventory: 150,
    maxInventory: 150,
    price: 5.0,
    aiScore: 0.84,
    status: "Active",
    color: "#f43f5e",
  },
  {
    id: "DCL-02",
    sku: "DCL-BAKU",
    name: "Baku Street Racing Liveries (Holographic)",
    technicalSpecs: "Exhibition V2 specialized vector graphics featuring regional insignias.",
    type: "DECAL",
    inventory: 24, // Triggers Needs List
    maxInventory: 200,
    price: 5.0,
    aiScore: 0.88,
    status: "Low Stock",
    color: "#06b6d4",
  },
];

const wammShopDecals: Product[] = [
  { id: "WS-01", sku: "DCL-WS01", name: "WammShop M3 GTR Most Wanted Livery", technicalSpecs: "Iconic blue/silver double-stripe set scaled for E46 body kits.", type: "DECAL", inventory: 85, maxInventory: 150, price: 5.0, aiScore: 0.98, status: "Active", color: "#0284c7" },
  { id: "WS-02", sku: "DCL-WS02", name: "WammShop R34 Underground 2 Tribal Wrap", technicalSpecs: "Metallic lime green side graphics from classic Bayview tuning.", type: "DECAL", inventory: 12, maxInventory: 150, price: 5.0, aiScore: 0.95, status: "Low Stock", color: "#22c55e" },
  { id: "WS-03", sku: "DCL-WS03", name: "WammShop Carbon Darius Le Mans R8 Set", technicalSpecs: "Stacked red speed vectors over clear A4 ultra-thin carrier sheet.", type: "DECAL", inventory: 40, maxInventory: 100, price: 5.0, aiScore: 0.92, status: "Active", color: "#dc2626" },
  { id: "WS-04", sku: "DCL-WS04", name: "WammShop ProStreet Battle Machine Decals", technicalSpecs: "Distressed metallic orange/grey slash patterns for hood/fenders.", type: "DECAL", inventory: 60, maxInventory: 120, price: 5.0, aiScore: 0.89, status: "Active", color: "#ea580c" },
  { id: "WS-05", sku: "DCL-WS05", name: "WammShop Heat Neon Flamingo Vice Tints", technicalSpecs: "Miami-inspired cyan and magenta neon retro gradients.", type: "DECAL", inventory: 110, maxInventory: 200, price: 5.0, aiScore: 0.94, status: "Active", color: "#ec4899" },
  { id: "WS-06", sku: "DCL-WS06", name: "WammShop Unbound Cel-Shaded Sparks", technicalSpecs: "Graffiti style driving tag visual trails in intense neon green.", type: "DECAL", inventory: 18, maxInventory: 100, price: 5.0, aiScore: 0.96, status: "Low Stock", color: "#84cc16" },
  { id: "WS-07", sku: "DCL-WS07", name: "WammShop Rachel's 350Z Dragon Liveries", technicalSpecs: "Intricate red/black oriental dragon vinyl vector pack.", type: "DECAL", inventory: 75, maxInventory: 150, price: 5.0, aiScore: 0.91, status: "Active", color: "#b91c1c" },
  { id: "WS-08", sku: "DCL-WS08", name: "WammShop Eddie's Gold Skyline Slashes", technicalSpecs: "High-contrast brushed gold racing blocks for straight panels.", type: "DECAL", inventory: 90, maxInventory: 180, price: 5.0, aiScore: 0.97, status: "Active", color: "#eab308" },
  { id: "WS-09", sku: "DCL-WS09", name: "WammShop Cross Corvette Interceptor Pack", technicalSpecs: "Federally styled high-visibility white/gold enforcement chevrons.", type: "DECAL", inventory: 50, maxInventory: 100, price: 5.0, aiScore: 0.88, status: "Active", color: "#facc15" },
  { id: "WS-10", sku: "DCL-WS10", name: "WammShop Blacklist 15 Ho-Seun Supra Striping", technicalSpecs: "Twin orange dual-fin hood runners and tribal wing extensions.", type: "DECAL", inventory: 85, maxInventory: 160, price: 5.0, aiScore: 0.90, status: "Active", color: "#f97316" },
  { id: "WS-11", sku: "DCL-WS11", name: "WammShop Bull's SLR McLaren Splash", technicalSpecs: "Monochrome technical mesh overlays with black edge flares.", type: "DECAL", inventory: 35, maxInventory: 120, price: 5.0, aiScore: 0.85, status: "Active", color: "#3f3f46" },
  { id: "WS-12", sku: "DCL-WS12", name: "WammShop Ronnie's Aston DB9 Yellow Flares", technicalSpecs: "Bold canary yellow wide swooshes targeting long wheelbases.", type: "DECAL", inventory: 15, maxInventory: 80, price: 5.0, aiScore: 0.93, status: "Low Stock", color: "#fef08a" },
  { id: "WS-13", sku: "DCL-WS13", name: "WammShop Ming's Gallardo Razor Edges", technicalSpecs: "Sharp isometric black/green triangle networks.", type: "DECAL", inventory: 105, maxInventory: 200, price: 5.0, aiScore: 0.95, status: "Active", color: "#10b981" },
  { id: "WS-14", sku: "DCL-WS14", name: "WammShop Webster's Corvette Speedlines", technicalSpecs: "Stealth green racing linear sweeps for full body wrap.", type: "DECAL", inventory: 45, maxInventory: 100, price: 5.0, aiScore: 0.87, status: "Active", color: "#047857" },
  { id: "WS-15", sku: "DCL-WS15", name: "WammShop JV's Viper Green Mamba Scales", technicalSpecs: "Holographic green snakeskin side graphic plates.", type: "DECAL", inventory: 95, maxInventory: 180, price: 5.0, aiScore: 0.94, status: "Active", color: "#059669" },
  { id: "WS-16", sku: "DCL-WS16", name: "WammShop Earl's Evo VIII Speedstar Kit", technicalSpecs: "Blue/white block digital camo decals for 1:64 rally conversions.", type: "DECAL", inventory: 8, maxInventory: 120, price: 5.0, aiScore: 0.99, status: "Low Stock", color: "#0369a1" },
  { id: "WS-17", sku: "DCL-WS17", name: "WammShop Jewels' Mustang GT Rose Graphics", technicalSpecs: "Crimson high-opacity single layered vinyl decal pack.", type: "DECAL", inventory: 65, maxInventory: 140, price: 5.0, aiScore: 0.91, status: "Active", color: "#be123c" },
  { id: "WS-18", sku: "DCL-WS18", name: "WammShop Baron's Cayman S Urban Swirls", technicalSpecs: "Gloss black organic curve shapes tailored for rounded arches.", type: "DECAL", inventory: 120, maxInventory: 220, price: 5.0, aiScore: 0.92, status: "Active", color: "#18181b" },
  { id: "WS-19", sku: "DCL-WS19", name: "WammShop Izzy's RX-8 Hot Magenta Accents", technicalSpecs: "Deep purple-magenta reflective pin strips and side graphics.", type: "DECAL", inventory: 70, maxInventory: 150, price: 5.0, aiScore: 0.89, status: "Active", color: "#d946ef" },
  { id: "WS-20", sku: "DCL-WS20", name: "WammShop Big Lou's Eclipse Lava Tints", technicalSpecs: "Blazing magma orange multi-tone fade sets.", type: "DECAL", inventory: 85, maxInventory: 160, price: 5.0, aiScore: 0.93, status: "Active", color: "#f97316" },
  { id: "WS-21", sku: "DCL-WS21", name: "WammShop Vic's Supra Racing Slashes", technicalSpecs: "Horizontal multi-tier racing stencils for lower sills.", type: "DECAL", inventory: 25, maxInventory: 100, price: 5.0, aiScore: 0.86, status: "Low Stock", color: "#0ea5e9" },
  { id: "WS-22", sku: "DCL-WS22", name: "WammShop Sonny's Golf GTI Street Camo", technicalSpecs: "Monotone grey/black urban geometric shard kit.", type: "DECAL", inventory: 55, maxInventory: 120, price: 5.0, aiScore: 0.84, status: "Active", color: "#71717a" },
  { id: "WS-23", sku: "DCL-WS23", name: "WammShop Aki Kimura Noise Bomb Wrap", technicalSpecs: "Traditional ProStreet high-saturation pink Japanese drift sponsor liveries.", type: "DECAL", inventory: 130, maxInventory: 250, price: 5.0, aiScore: 0.97, status: "Active", color: "#f43f5e" },
  { id: "WS-24", sku: "DCL-WS24", name: "WammShop Ryo Watanabe Showdown Dragon", technicalSpecs: "Aggressive gold/black tail side body art decals.", type: "DECAL", inventory: 5, maxInventory: 80, price: 5.0, aiScore: 0.99, status: "Low Stock", color: "#ca8a04" },
  { id: "WS-25", sku: "DCL-WS25", name: "WammShop Karol Monroe Grip Runner Decals", technicalSpecs: "Precision red tech boxes and speed metrics vectors.", type: "DECAL", inventory: 75, maxInventory: 150, price: 5.0, aiScore: 0.90, status: "Active", color: "#e11d48" },
  { id: "WS-26", sku: "DCL-WS26", name: "WammShop Super Promotion Octane Skulls", technicalSpecs: "Ghosted monochrome skull matrices for hood/roof installation.", type: "DECAL", inventory: 90, maxInventory: 180, price: 5.0, aiScore: 0.95, status: "Active", color: "#a1a1aa" },
  { id: "WS-27", sku: "DCL-WS27", name: "WammShop Outlaw Street Retro Grids", technicalSpecs: "Vector cyber grid lines with 80s arcade horizon styles.", type: "DECAL", inventory: 40, maxInventory: 100, price: 5.0, aiScore: 0.87, status: "Active", color: "#a855f7" },
  { id: "WS-28", sku: "DCL-WS28", name: "WammShop Apex Glide Hyper-Reflective", technicalSpecs: "Ultra-bright mirror silver chrome waterslide logos.", type: "DECAL", inventory: 115, maxInventory: 200, price: 5.0, aiScore: 0.96, status: "Active", color: "#f1f5f9" },
  { id: "WS-29", sku: "DCL-WS29", name: "WammShop Speedhunters Iconic Stencils", technicalSpecs: "Curated collection of windshield banners and arch text vectors.", type: "DECAL", inventory: 65, maxInventory: 140, price: 5.0, aiScore: 0.92, status: "Active", color: "#ffffff" },
  { id: "WS-30", sku: "DCL-WS30", name: "WammShop Nitrous Syndicate Lightning", technicalSpecs: "Electric blue branched lightning arcs tailored for dark color models.", type: "DECAL", inventory: 22, maxInventory: 100, price: 5.0, aiScore: 0.94, status: "Low Stock", color: "#0284c7" }
];

const rimShortcuts: Record<string, string> = {
  "TM-01": "AMG-5", "TM-02": "MOD-12", "TM-03": "MESH-BLK", "TM-04": "DRFT-GLD", "TM-05": "ALP-TURB",
  "TM-06": "BBS-E88", "TM-07": "ALFA-CLV", "TM-08": "Y-MESH", "TM-09": "ADV-TRI", "TM-10": "STEALTH-5",
  "TM-11": "TE37-C", "TM-12": "LUX-15", "TM-13": "BBS-RS", "TM-14": "STEEL-M", "TM-15": "RPF1-W",
  "TM-16": "HRT-PURP", "TM-17": "STAR-5", "TM-18": "HEX-12", "TM-19": "V-MOD", "TM-20": "MESH-R",
  "TM-21": "TURBO-F", "TM-22": "W-EQUIP", "TM-23": "RS-WAT", "TM-24": "ROTO-4", "TM-25": "SP-GT",
  "TM-26": "CON-6", "TM-27": "MESH-SLV", "TM-28": "D-DISH", "TM-29": "AERO-D", "TM-30": "V-RACE",
  "TM-31": "BBS-LM", "TM-32": "SL-5", "TM-33": "TRK-8", "TM-34": "VIP-D", "TM-35": "MEIST-S1",
  "TM-36": "CLS-MSH", "TM-37": "BLK-CON", "TM-38": "EQ-01", "TM-39": "HEX-HNY", "TM-40": "RET-STR",
  "TM-41": "DP-5", "TM-42": "STR-RVT"
};

const dioramaFigures: Product[] = [
  { id: "DIO-01", sku: "FIG-DIO01", name: "Mechanic w/ Wrench", technicalSpecs: "Standing mechanic figure holding wrench, 1:64 scale.", type: "DIORAMA", inventory: 20, maxInventory: 60, price: 12.0, aiScore: 0.88, status: "Active", color: "#a855f7" },
  { id: "DIO-02", sku: "FIG-DIO02", name: "Drift Driver (Helmet)", technicalSpecs: "Racing driver standing with helmet under arm.", type: "DIORAMA", inventory: 15, maxInventory: 50, price: 12.0, aiScore: 0.91, status: "Active", color: "#ec4899" },
  { id: "DIO-03", sku: "FIG-DIO03", name: "Gas Station Attendant", technicalSpecs: "Retro fuel pump attendant with cap and nozzle.", type: "DIORAMA", inventory: 8, maxInventory: 40, price: 12.0, aiScore: 0.85, status: "Low Stock", color: "#f97316" },
  { id: "DIO-04", sku: "FIG-DIO04", name: "Photographer w/ Camera", technicalSpecs: "Kneeling photographer with DSLR, car show pose.", type: "DIORAMA", inventory: 25, maxInventory: 60, price: 12.0, aiScore: 0.90, status: "Active", color: "#06b6d4" },
  { id: "DIO-05", sku: "FIG-DIO05", name: "Traffic Cone Set (x6)", technicalSpecs: "Set of 6 miniature traffic cones for diorama scenes.", type: "DIORAMA", inventory: 40, maxInventory: 100, price: 12.0, aiScore: 0.82, status: "Active", color: "#f59e0b" },
  { id: "DIO-06", sku: "FIG-DIO06", name: "Tire Stack Prop", technicalSpecs: "Stacked tire pile for garage/shop diorama backdrop.", type: "DIORAMA", inventory: 12, maxInventory: 50, price: 12.0, aiScore: 0.87, status: "Active", color: "#3f3f46" },
];

export default function ProductsPage() {
  const [products, setProducts] = usePersistedState<Product[]>("164b_products", [...initialProducts, ...wammShopDecals, ...dioramaFigures]);
  const [sortBy, setSortBy] = useState<keyof Product>("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [filterType, setFilterType] = useState<"ALL" | "RIM" | "DECAL" | "DIORAMA">("ALL");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  
  // Add product form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSku, setNewSku] = useState("");
  const [newName, setNewName] = useState("");
  const [newSpecs, setNewSpecs] = useState("");
  const [newType, setNewType] = useState<ProductType>("RIM");
  const [newPrice, setNewPrice] = useState("8.00");
  const [newInventory, setNewInventory] = useState("50");
  const [newSpoke, setNewSpoke] = useState("6");
  const [newColor, setNewColor] = useState("#e4e4e7");

  // Edit modal state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editInventory, setEditInventory] = useState("");
  const [editSpecs, setEditSpecs] = useState("");
  
  // Image upload state
  const [productImages, setProductImages] = useState<Record<string, string>>({});
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [uploadingForId, setUploadingForId] = useState<string | null>(null);

  // Load images from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("164b_product_images");
      if (stored) setProductImages(JSON.parse(stored));
    } catch { /* silent */ }
  }, []);

  const saveImage = (productId: string, dataUrl: string) => {
    const updated = { ...productImages, [productId]: dataUrl };
    setProductImages(updated);
    try { localStorage.setItem("164b_product_images", JSON.stringify(updated)); } catch { /* storage full */ }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadingForId) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const dataUrl = evt.target?.result as string;
      saveImage(uploadingForId, dataUrl);
      setUploadingForId(null);
    };
    reader.readAsDataURL(file);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const openEdit = (p: Product) => {
    setEditingProduct(p);
    setEditName(p.name);
    setEditPrice(p.price.toString());
    setEditInventory(p.inventory.toString());
    setEditSpecs(p.technicalSpecs || "");
  };

  const saveEdit = () => {
    if (!editingProduct) return;
    setProducts((prev: Product[]) => prev.map(p => p.id === editingProduct.id ? {
      ...p,
      name: editName,
      price: parseFloat(editPrice) || p.price,
      inventory: parseInt(editInventory) || p.inventory,
      technicalSpecs: editSpecs,
      status: (parseInt(editInventory) || p.inventory) < 30 ? "Low Stock" : "Active",
    } : p));
    setEditingProduct(null);
  };

  // Reorder dispatch notification state
  const [dispatchLogs, setDispatchLogs] = useState<Array<{ id: string; time: string; msg: string; country: string }>>([]); 

  const handleSort = (field: keyof Product) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder(field === "id" ? "asc" : "desc");
    }
  };

  // Sort logic handling strings and numbers securely
  const sortedProducts = [...products]
    .filter(p => filterType === "ALL" || p.type === filterType)
    .sort((a, b) => {
      let valA: any = a[sortBy] !== undefined ? a[sortBy] : "";
      let valB: any = b[sortBy] !== undefined ? b[sortBy] : "";
      
      // Specialize numeric sort for IDs like TM-01 vs TM-02
      if (sortBy === "id") {
        const numA = parseInt(a.id.replace(/\D/g, "")) || 0;
        const numB = parseInt(b.id.replace(/\D/g, "")) || 0;
        if (numA !== numB) return sortOrder === "asc" ? numA - numB : numB - numA;
      }

      if (typeof valA === "string") {
        valA = valA.toLowerCase();
        valB = (valB || "").toString().toLowerCase();
      }
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  // Extract low stock items for the Needs List
  const needsList = products.filter((p) => p.inventory < 30);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newSku) return;

    const invNum = Number(newInventory) || 0;
    const item: Product = {
      id: `TM-${(products.length + 1).toString().padStart(2, "0")}`,
      sku: newSku.toUpperCase(),
      name: newName,
      technicalSpecs: newSpecs || "Custom client configured SLA plate profile.",
      type: newType,
      inventory: invNum,
      maxInventory: Math.max(invNum * 2, 100),
      price: Number(newPrice) || (newType === "RIM" ? 8.0 : 5.0),
      aiScore: Number((0.8 + Math.random() * 0.18).toFixed(2)),
      status: invNum < 30 ? "Low Stock" : "Active",
      color: newColor,
      spokeCount: newType === "RIM" ? Number(newSpoke) : undefined,
    };

    setProducts([item, ...products]);
    setNewSku("");
    setNewName("");
    setNewSpecs("");
    setShowAddForm(false);
  };

  // Dispatch replenishment order to international hubs
  const handleRequestOrder = (productId: string, country: "China" | "Malaysia" | "Turkey") => {
    const targetProduct = products.find((p) => p.id === productId);
    if (!targetProduct) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logMsg = `Dispatched replenishment request for ${targetProduct.name} (${targetProduct.id}) [+100 units] to factory hub in ${country}.`;
    
    setDispatchLogs((prev) => [{ id: Date.now().toString(), time: timestamp, msg: logMsg, country }, ...prev]);

    // Complete the loop by updating product inventory after simulated delay
    setTimeout(() => {
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id === productId) {
            const updatedInv = p.inventory + 100;
            return {
              ...p,
              inventory: updatedInv,
              status: updatedInv < 30 ? "Low Stock" : "Active",
            };
          }
          return p;
        })
      );
    }, 600);
  };

  // Quick manual adjustment to demo low stock reactive state loop
  const handleAdjustStock = (productId: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedInv = Math.max(0, p.inventory + delta);
          return {
            ...p,
            inventory: updatedInv,
            status: updatedInv < 30 ? "Low Stock" : "Active",
          };
        }
        return p;
      })
    );
  };

  // Gorgeous Dynamic CSS/SVG Thumbnail Renderer matching technical specifics perfectly
  const renderThumbnail = (p: Product) => {
    if (p.type === "RIM") {
      const spokes = p.spokeCount || 6;
      return (
        <div className="w-12 h-12 rounded-full bg-zinc-950 border-2 border-zinc-700 flex items-center justify-center relative shadow-inner overflow-hidden flex-shrink-0 group">
          {/* Rim Outer Lip Finish */}
          <div className="absolute inset-1.5 rounded-full border-2 transition-transform duration-700 group-hover:rotate-180" style={{ borderColor: p.color }} />
          {/* Center cap */}
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-400 z-10 shadow border border-zinc-950" />
          {/* Dynamic CSS Spokes representation */}
          {Array.from({ length: spokes }).map((_, idx) => {
            const angle = (idx / spokes) * 360;
            return (
              <div
                key={idx}
                className="absolute w-0.5 h-4 origin-bottom transition-transform duration-700 group-hover:scale-y-110"
                style={{
                  backgroundColor: p.color,
                  transform: `rotate(${angle}deg) translateY(-50%)`,
                }}
              />
            );
          })}
        </div>
      );
    } else if (p.type === "DIORAMA") {
      // DIORAMA 3D figure thumbnail
      return (
        <div className="w-12 h-12 rounded bg-zinc-950 border border-zinc-800 flex flex-col items-center justify-center p-1 relative overflow-hidden flex-shrink-0 group">
          <div className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity bg-gradient-to-br from-purple-500 to-pink-500" />
          <div className="text-lg">🧍</div>
          <span className="absolute bottom-0.5 right-1 text-[7px] font-bold text-purple-400 font-mono">3D</span>
        </div>
      );
    } else {
      // DECAL graphic thumbnail
      return (
        <div className="w-12 h-12 rounded bg-zinc-950 border border-zinc-800 flex flex-col items-center justify-center p-1 relative overflow-hidden flex-shrink-0 group">
          <div className="absolute inset-0 opacity-25 group-hover:opacity-40 transition-opacity" style={{ backgroundColor: p.color }} />
          <div className="w-full h-2 mb-1 rounded-sm" style={{ backgroundColor: p.color }} />
          <div className="w-4/5 h-1 rounded-sm bg-zinc-300 self-start" />
          <div className="w-3/5 h-0.5 mt-1 rounded-sm bg-zinc-500 self-end" />
          <span className="absolute bottom-0.5 right-1 text-[7px] font-bold text-zinc-400 font-mono">A4 Set</span>
        </div>
      );
    }
  };

  return (
    <div className="space-y-8 font-mono animate-fade-in pb-16">
      
      {/* Header section */}
      <header className="border-b border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <div className="text-[10px] text-orange-500 font-bold tracking-widest uppercase mb-1">
            COMMERCE LAYER & COMPLETE HARDWARE LEDGER
          </div>
          <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase font-sans">
            Master Product Catalog
          </h1>
          <p className="text-zinc-500 mt-1 text-xs uppercase tracking-widest">
            Rims ($8) • Decals ($5) • 3D Figures ($12) — Click edit to attach images
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex bg-zinc-900 border border-zinc-800 rounded overflow-hidden">
            <button onClick={() => setViewMode("grid")}
              className={`px-3 py-2 text-xs font-bold transition-colors ${viewMode === "grid" ? "bg-orange-500 text-black" : "text-zinc-500 hover:text-white"}`}>▦ Grid</button>
            <button onClick={() => setViewMode("list")}
              className={`px-3 py-2 text-xs font-bold transition-colors ${viewMode === "list" ? "bg-orange-500 text-black" : "text-zinc-500 hover:text-white"}`}>☰ List</button>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className={`px-4 py-2 font-bold uppercase tracking-wider text-xs transition-colors rounded-sm flex items-center space-x-2 ${
              showAddForm ? "bg-zinc-800 text-white" : "bg-orange-600 hover:bg-orange-500 text-black font-black shadow-lg"
            }`}
          >
            <span>{showAddForm ? "✕ Close" : "+ Add Product"}</span>
          </button>
        </div>
      </header>

      {/* Hidden image input for upload */}
      <input ref={imageInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

      {/* Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={() => setEditingProduct(null)}>
          <div className="bg-zinc-900 border border-orange-500/40 rounded-lg p-6 w-full max-w-lg space-y-4 animate-fade-in" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Edit: {editingProduct.id}</h3>
              <button onClick={() => setEditingProduct(null)} className="text-zinc-500 hover:text-white">✕</button>
            </div>
            {productImages[editingProduct.id] && (
              <img src={productImages[editingProduct.id]} alt="Product" className="w-full h-32 object-cover rounded border border-zinc-800" />
            )}
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <label className="block text-[10px] text-zinc-400 uppercase mb-1">Product Name</label>
                <input type="text" value={editName} onChange={e => setEditName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-orange-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] text-zinc-400 uppercase mb-1">Price ($)</label>
                <input type="text" value={editPrice} onChange={e => setEditPrice(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-orange-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-[10px] text-zinc-400 uppercase mb-1">Stock</label>
                <input type="number" value={editInventory} onChange={e => setEditInventory(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-orange-500 focus:outline-none" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] text-zinc-400 uppercase mb-1">Technical Specs</label>
                <input type="text" value={editSpecs} onChange={e => setEditSpecs(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-orange-500 focus:outline-none" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] text-zinc-400 uppercase mb-1">Product Image</label>
                <button onClick={() => { setUploadingForId(editingProduct.id); imageInputRef.current?.click(); }}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded uppercase w-full transition-colors">
                  📷 {productImages[editingProduct.id] ? "Change Image" : "Upload Image"}
                </button>
              </div>
            </div>
            <div className="flex space-x-2 pt-2 border-t border-zinc-800">
              <button onClick={saveEdit}
                className="flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-500 text-black font-bold text-xs uppercase rounded">Save Changes</button>
              <button onClick={() => setEditingProduct(null)}
                className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs font-bold uppercase rounded">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Grid View */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {sortedProducts.map(p => (
            <div key={p.id} className="bg-zinc-900 border border-zinc-800 rounded overflow-hidden hover:border-orange-500/30 transition-all group">
              {/* Product Image */}
              <div className="h-28 bg-zinc-950 flex items-center justify-center relative overflow-hidden">
                {productImages[p.id] ? (
                  <img src={productImages[p.id]} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-3xl opacity-30">{p.type === "RIM" ? "🔩" : p.type === "DECAL" ? "🎨" : "🧍"}</div>
                )}
                <span className={`absolute top-1 right-1 px-1 py-0.5 rounded text-[7px] font-bold uppercase ${
                  p.type === "RIM" ? "bg-cyan-950 text-cyan-400" : p.type === "DECAL" ? "bg-purple-950 text-purple-400" : "bg-pink-950 text-pink-400"
                }`}>{p.type}</span>
                {p.status === "Low Stock" && <span className="absolute top-1 left-1 px-1 py-0.5 rounded text-[7px] bg-rose-950 text-rose-400 font-bold">LOW</span>}
              </div>
              <div className="p-2 space-y-1">
                <div className="text-[10px] text-zinc-500 font-mono">{p.id}</div>
                <div className="text-[11px] font-bold text-white truncate font-sans">{p.name}</div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-orange-400">${p.price.toFixed(2)}</span>
                  <span className={`text-[10px] font-mono ${p.inventory < 30 ? "text-rose-400" : "text-zinc-500"}`}>{p.inventory} stk</span>
                </div>
                <button onClick={() => openEdit(p)}
                  className="w-full mt-1 px-2 py-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white text-[9px] font-bold rounded uppercase tracking-wider transition-colors">
                  ✏️ Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* LIST VIEW — Banner + Form + Needs + Table */}
      {viewMode === "list" && (<>

      {/* Stunning Visual Master Display Banner */}
      <div className="relative rounded border border-zinc-800 overflow-hidden shadow-2xl bg-zinc-950 group">
        <img 
          src="/rims_catalog_banner.png" 
          alt="164Baku Diecast Rims Showcase" 
          className="w-full h-48 md:h-64 object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
          onError={(e) => {
            // Fallback gradient hide if banner load glitches
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent flex flex-col justify-end p-6 pointer-events-none">
          <span className="text-[10px] font-mono text-cyan-400 font-bold tracking-widest uppercase bg-zinc-950/80 border border-cyan-500/30 px-2 py-0.5 rounded self-start mb-2">
            PREMIUM HIGH-FIDELITY SLA ARRAY // SCALE 1:64
          </span>
          <h2 className="text-xl md:text-2xl font-black text-white font-sans uppercase tracking-tight">
            Verified Physical Rim Prototypes Catalog
          </h2>
          <p className="text-zinc-400 text-xs mt-1 max-w-2xl font-sans">
            Precision engineering files configured for continuous resin baths. Fully integrated with automated telemetry stock flags triggering factory API restocks to China, Malaysia, and Turkey.
          </p>
        </div>
      </div>

      {/* Stateful Add Product Form Pane */}
      {showAddForm && (
        <form onSubmit={handleAddProduct} className="bg-zinc-900 border border-cyan-500/40 p-6 rounded space-y-4 animate-fade-in">
          <div className="text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-zinc-800 pb-2">
            Inject New Asset into Local Reactive State
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">SKU Code</label>
              <input
                type="text"
                placeholder="e.g. RIM-CUSTOM"
                value={newSku}
                onChange={(e) => setNewSku(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white uppercase focus:border-cyan-500 focus:outline-none"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Product Title / Brand Style</label>
              <input
                type="text"
                placeholder="e.g. Work Equip 03 Split Lip"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Asset Category</label>
              <select
                value={newType}
                onChange={(e) => {
                  const t = e.target.value as ProductType;
                  setNewType(t);
                  setNewPrice(t === "RIM" ? "8.00" : t === "DECAL" ? "5.00" : "12.00");
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
              >
                <option value="RIM">RIM ($8.00 USD)</option>
                <option value="DECAL">DECAL ($5.00 USD)</option>
                <option value="DIORAMA">3D FIGURE ($12.00 USD)</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Technical Specifics Description</label>
              <input
                type="text"
                placeholder="e.g. Multi-spoke mirror polished edge with deep central bucket."
                value={newSpecs}
                onChange={(e) => setNewSpecs(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Base Price ($ USD)</label>
              <input
                type="text"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white font-bold text-cyan-400 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Initial Stock Count</label>
              <input
                type="number"
                value={newInventory}
                onChange={(e) => setNewInventory(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
              />
              <span className="text-[9px] text-rose-400 block mt-0.5">Set &lt; 30 to test auto-routing to Needs List</span>
            </div>

            {newType === "RIM" ? (
              <div>
                <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Spoke Geometry Count</label>
                <input
                  type="number"
                  value={newSpoke}
                  onChange={(e) => setNewSpoke(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
                />
              </div>
            ) : (
              <div>
                <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Dominant Livery Tint</label>
                <input
                  type="color"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  className="w-full h-8 bg-zinc-950 border border-zinc-800 rounded p-0.5 cursor-pointer"
                />
              </div>
            )}

            {newType === "RIM" && (
              <div>
                <label className="block text-[10px] text-zinc-400 uppercase tracking-wider mb-1">Hardware Finish Tint</label>
                <input
                  type="color"
                  value={newColor}
                  onChange={(e) => setNewColor(e.target.value)}
                  className="w-full h-8 bg-zinc-950 border border-zinc-800 rounded p-0.5 cursor-pointer"
                />
              </div>
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-widest text-xs transition-colors rounded-sm"
            >
              Confirm Injection into Catalog
            </button>
          </div>
        </form>
      )}

      {/* Automated Low Stock Needs List & Supplier Reorder Trigger Engine */}
      {needsList.length > 0 && (
        <div className="bg-zinc-950 border-2 border-rose-500/60 p-6 rounded-sm space-y-4 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 bg-rose-500 text-black font-extrabold text-[9px] px-3 py-1 uppercase tracking-widest">
            CRITICAL PROCUREMENT LOOP // {needsList.length} ASSETS REQUIRED
          </div>

          <div>
            <h2 className="text-sm font-bold text-rose-400 uppercase tracking-widest flex items-center space-x-2">
              <span className="animate-ping">⚠️</span>
              <span>Urgent Procurement Needs List</span>
            </h2>
            <p className="text-[11px] text-zinc-400 mt-1">
              Autonomous telemetry detects specific wheel designs or decal plates falling below critical stock targets. Trigger the international APIs below to restock inventories live.
            </p>
          </div>

          {/* Render individual items requiring reorder with action buttons */}
          <div className="grid grid-cols-1 gap-3 pt-2 max-h-96 overflow-y-auto pr-2">
            {needsList.map((item) => (
              <div key={item.id} className="bg-zinc-900 border border-zinc-800 p-3 rounded flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3">
                
                {/* Item Details */}
                <div className="flex items-center space-x-3">
                  {renderThumbnail(item)}
                  <div>
                    <div className="flex items-center space-x-2 flex-wrap">
                      <span className="text-xs font-bold text-white font-sans">{item.name}</span>
                      <span className="text-[9px] font-mono font-bold text-cyan-400 px-1.5 py-0.5 bg-zinc-950 rounded border border-zinc-800">
                        {item.id}
                      </span>
                      <span className="text-[9px] font-mono text-zinc-500">
                        ({item.sku})
                      </span>
                    </div>
                    
                    {item.technicalSpecs && (
                      <p className="text-[10px] text-zinc-400 mt-0.5 line-clamp-1 font-sans italic">
                        "{item.technicalSpecs}"
                      </p>
                    )}

                    <div className="text-[11px] text-zinc-400 mt-1 flex items-center space-x-3 font-mono">
                      <span>Stock: <strong className="text-rose-500 font-bold">{item.inventory}</strong> / {item.maxInventory}</span>
                      <span>•</span>
                      <span>AI Reorder Confidence: <strong className="text-cyan-400">{item.aiScore}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Directable Action Reorder Buttons */}
                <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-2 border-t lg:border-t-0 pt-2 lg:pt-0 border-zinc-800/60">
                  <span className="text-[9px] text-zinc-500 uppercase tracking-wider self-start sm:self-center font-mono">Signal API:</span>
                  
                  <div className="grid grid-cols-3 gap-1.5 w-full sm:w-auto font-mono">
                    <button
                      onClick={() => handleRequestOrder(item.id, "China")}
                      className="px-2 py-1.5 bg-zinc-950 hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 border border-rose-500/30 rounded text-[10px] font-bold tracking-tight transition-all text-center uppercase"
                    >
                      🇨🇳 China (+100)
                    </button>
                    
                    <button
                      onClick={() => handleRequestOrder(item.id, "Malaysia")}
                      className="px-2 py-1.5 bg-zinc-950 hover:bg-amber-950/40 text-amber-400 hover:text-amber-300 border border-amber-500/30 rounded text-[10px] font-bold tracking-tight transition-all text-center uppercase"
                    >
                      🇲🇾 Malaysia (+100)
                    </button>

                    <button
                      onClick={() => handleRequestOrder(item.id, "Turkey")}
                      className="px-2 py-1.5 bg-zinc-950 hover:bg-emerald-950/40 text-emerald-400 hover:text-emerald-300 border border-emerald-500/30 rounded text-[10px] font-bold tracking-tight transition-all text-center uppercase"
                    >
                      🇹🇷 Turkey (+100)
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Dispatch verification feedback stream logs */}
          {dispatchLogs.length > 0 && (
            <div className="bg-zinc-950 p-3 rounded border border-zinc-800 font-mono text-xs max-h-32 overflow-y-auto space-y-1 pt-2">
              <div className="text-[9px] text-zinc-500 uppercase tracking-widest border-b border-zinc-900 pb-1 mb-2">
                🔒 Encrypted API Reorder Transmission Stream Logs
              </div>
              {dispatchLogs.map((log) => (
                <div key={log.id} className="text-emerald-400 flex items-start space-x-2 animate-fade-in">
                  <span className="text-zinc-600 text-[10px]">{log.time}</span>
                  <span className="text-white text-[10px] font-bold">[{log.country.toUpperCase()}_API]</span>
                  <span className="text-zinc-300 text-[11px]">{log.msg}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main Asset Catalog Table Pane */}
      <div className="bg-zinc-900 border border-zinc-800 rounded shadow-md overflow-hidden">
        
        {/* Table Top Toolbar: Sorting controls & filters */}
        <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          
          {/* Type filters */}
          <div className="flex items-center space-x-1 font-mono text-[10px]">
            <span className="text-zinc-500 uppercase tracking-wider mr-2 font-bold">Category Slicing:</span>
            {(["ALL", "RIM", "DECAL", "DIORAMA"] as Array<"ALL" | "RIM" | "DECAL" | "DIORAMA">).map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-2 py-1 font-bold rounded uppercase tracking-wider transition-colors ${
                  filterType === t 
                    ? "bg-zinc-800 text-white border border-zinc-700" 
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {t === "ALL" ? "All Array" : t === "RIM" ? "Rims ($8)" : t === "DECAL" ? "Decals ($5)" : "3D Figures ($12)"}
              </button>
            ))}
          </div>

          {/* Sorting metrics controls */}
          <div className="flex items-center space-x-1 flex-wrap gap-y-1 font-mono">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider mr-2">Sort Vector:</span>
            
            {([
              { label: "ID Code", key: "id" },
              { label: "AI Score", key: "aiScore" },
              { label: "Base Price", key: "price" },
              { label: "Stock Count", key: "inventory" },
              { label: "Brand Style", key: "name" },
            ] as Array<{ label: string; key: keyof Product }>).map((s) => (
              <button
                key={s.key}
                onClick={() => handleSort(s.key)}
                className={`px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider transition-colors ${
                  sortBy === s.key
                    ? "bg-zinc-800 text-cyan-400 border border-cyan-500/40"
                    : "bg-zinc-900 text-zinc-500 hover:text-white"
                }`}
              >
                {s.label} {sortBy === s.key ? (sortOrder === "asc" ? "▲" : "▼") : ""}
              </button>
            ))}
          </div>
        </div>

        {/* Stateful Table Rendering */}
        <div className="overflow-x-auto max-h-[750px] overflow-y-auto">
          <table className="w-full text-left text-sm font-sans relative">
            <thead className="bg-zinc-950 border-b border-zinc-800 text-zinc-500 tracking-widest uppercase text-[10px] font-mono sticky top-0 z-20">
              <tr>
                <th className="p-3 font-normal">Asset Specimen</th>
                <th className="p-3 font-normal">Hardware ID</th>
                <th className="p-3 font-normal">Brand Title & Technical Specifics</th>
                <th className="p-3 font-normal">Type Category</th>
                <th className="p-3 font-normal">Stock Level</th>
                <th className="p-3 font-normal">Unit Price</th>
                <th className="p-3 font-normal">AI Yield Pred</th>
                <th className="p-3 font-normal text-right">State Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 text-zinc-300 font-mono text-xs">
              {sortedProducts.map((p) => (
                <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors">
                  
                  {/* Media visual representation */}
                  <td className="p-3">
                    {renderThumbnail(p)}
                  </td>

                  {/* ID & SKU */}
                  <td className="p-3">
                    <div className="flex items-center space-x-1.5 flex-wrap">
                      <span className="font-extrabold text-white text-xs font-mono">
                        {p.id}
                      </span>
                      {rimShortcuts[p.id] && (
                        <span className="text-[8px] bg-cyan-950 text-cyan-400 px-1 py-0.2 rounded border border-cyan-800 font-bold tracking-tight font-mono">
                          ⚡ {rimShortcuts[p.id]}
                        </span>
                      )}
                    </div>
                    <span className="text-[9px] text-zinc-500 font-mono block mt-0.5">
                      {p.sku}
                    </span>
                  </td>

                  {/* Name & Specifics */}
                  <td className="p-3 max-w-sm font-sans">
                    <div className="font-bold text-white text-xs">{p.name}</div>
                    {p.technicalSpecs ? (
                      <div className="text-[11px] text-zinc-400 mt-0.5 leading-tight font-serif italic">
                        "{p.technicalSpecs}"
                      </div>
                    ) : (
                      <div className="text-[10px] text-zinc-600 mt-0.5 italic">
                        Standard continuous rim build file.
                      </div>
                    )}
                    <div className="text-[9px] font-mono text-zinc-500 mt-1 flex items-center space-x-2">
                      <span>Shader Tint: <strong style={{ color: p.color }}>{p.color}</strong></span>
                      {p.spokeCount && <span>• Spokes: <strong>{p.spokeCount}</strong></span>}
                    </div>
                  </td>

                  {/* Type */}
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded tracking-wider inline-block ${
                      p.type === "RIM" ? "bg-cyan-950 text-cyan-400 border border-cyan-500/20" : "bg-rose-950 text-rose-400 border border-rose-500/20"
                    }`}>
                      {p.type}
                    </span>
                  </td>

                  {/* Inventory reactive cells */}
                  <td className="p-3">
                    <div className="flex items-center space-x-1.5">
                      <span className={`font-bold text-xs ${p.inventory < 30 ? "text-rose-500 animate-pulse" : "text-white"}`}>
                        {p.inventory}
                      </span>
                      <span className="text-zinc-600 text-[10px]">/ {p.maxInventory}</span>
                      
                      {/* Reactive demo stepper to easily push values to low stock state */}
                      <div className="flex flex-col space-y-0.5 pl-1">
                        <button
                          onClick={() => handleAdjustStock(p.id, 5)}
                          title="Simulate +5 production output"
                          className="w-3.5 h-2.5 bg-zinc-800 hover:bg-zinc-700 text-[7px] text-zinc-400 hover:text-white rounded flex items-center justify-center font-bold"
                        >
                          ▲
                        </button>
                        <button
                          onClick={() => handleAdjustStock(p.id, -10)}
                          title="Simulate -10 order depletion"
                          className="w-3.5 h-2.5 bg-zinc-800 hover:bg-zinc-700 text-[7px] text-zinc-400 hover:text-white rounded flex items-center justify-center font-bold"
                        >
                          ▼
                        </button>
                      </div>
                    </div>
                    {p.inventory < 30 && (
                      <span className="text-[8px] text-rose-500 block mt-0.5 font-bold tracking-tight uppercase">
                        Urgent Reorder
                      </span>
                    )}
                  </td>

                  {/* Price */}
                  <td className="p-3 font-bold text-xs text-emerald-400">
                    ${p.price.toFixed(2)}
                  </td>

                  {/* AI Score */}
                  <td className="p-3">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[11px] font-bold text-zinc-300">{p.aiScore}</span>
                      <div className="w-10 bg-zinc-950 h-1 rounded-full overflow-hidden hidden sm:block">
                        <div
                          className="bg-cyan-500 h-1 rounded-full"
                          style={{ width: `${p.aiScore * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Status controls */}
                  <td className="p-3 text-right">
                    <span className={`px-2 py-0.5 text-[8px] uppercase tracking-wider rounded font-bold inline-block ${
                      p.inventory < 30 
                        ? "bg-rose-950 text-rose-400 border border-rose-500/30" 
                        : "bg-zinc-950 text-zinc-400 border border-zinc-800"
                    }`}>
                      {p.inventory < 30 ? "Low Stock" : "Active"}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Guidance */}
        <div className="p-3 bg-zinc-950 border-t border-zinc-800 text-[10px] text-zinc-500 font-mono text-center">
          💡 Click the <span className="text-zinc-300">▲ / ▼ arrow controls</span> next to stock levels to immediately simulate batch production gains or drops into the autonomous procurement pipeline.
        </div>

      </div>

      </>)}

    </div>
  );
}
