"use client";

import { useState } from "react";

import { Tabs } from "@/shared/ui/actions/tabs.component";
import { Section } from "@/shared/ui/layout/section.component";
import { ViewToggle } from "@/shared/view-mode/view-toggle.component";

import { GiftsTab } from "../components/gifts-tab.component";
import type { ListContext } from "../describe-audience";
import { useGiftsSummary } from "../hooks/use-gifts-summary";

export function GiftsView(context: ListContext) {
  const summary = useGiftsSummary(context.owner.id);
  const [group, setGroup] = useState<keyof typeof summary>("ideas");

  return (
    <Section as="h2" title="Regalos" action={<ViewToggle />}>
      <Tabs
        label="Qué regalos ver"
        value={group}
        onChange={setGroup}
        tabs={[
          { value: "ideas", label: "Ideas", count: summary.ideas.total },
          {
            value: "received",
            label: "Regalos pasados",
            count: summary.received.total,
          },
        ]}
      />
      <GiftsTab
        key={group}
        {...context}
        isReceived={group === "received"}
        summary={summary[group]}
      />
    </Section>
  );
}
