"use client";

import React from "react";
import { PATIENT_COUNTS } from "./data";
import { Area, AreaChart, CartesianGrid, XAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

function SimpleTooltip({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-white border border-border shadow rounded p-2 text-xs">
      <div className="font-medium">{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex justify-between">
          <div className="text-muted-foreground">{p.name || p.dataKey}</div>
          <div className="font-mono font-medium">{p.value}</div>
        </div>
      ))}
    </div>
  );
}

export const PatientCountView = () => {
  const id = React.useId();
  const gradientId = `fillPatients-${id}`;

  const counts = PATIENT_COUNTS.map((c) => ({ date: `2024-07-${String(c.day).padStart(2, "0")}`, patients: c.count }));

  return (
    <div className="md:max-w-[452px] max-w-[calc(100dvw-80px)] w-full pb-6 flex flex-col gap-4">
      <motion.div
        className="flex flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="text-zinc-500 text-sm">Patient Count</div>
        <div className="font-semibold">{`${Math.round(counts.reduce((s, c) => s + c.patients, 0) / counts.length)} patients`}</div>
      </motion.div>

      <div className="h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={counts}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0.08} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: string | number) => new Date(String(v)).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            />
            <Tooltip content={<SimpleTooltip />} />
            <Area dataKey="patients" name="Patients" type="natural" fill={`url(#${gradientId})`} stroke="var(--chart-2)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PatientCountView;
