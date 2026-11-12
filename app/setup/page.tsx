import { PageHeader } from "@/components/page-header";
import { SetupList } from "@/components/setup-list";
import { setupGroups, setupTotal } from "@/data/setup";

export const metadata = {
  title: "my setup — mihai crisan",
  description: "what i use, daily.",
};

export default function SetupPage() {
  return (
    // clips tooltips on the edge tiles that would otherwise scroll sideways on phones
    <div className="overflow-x-clip">
      <div className="mx-auto max-w-2xl px-6 pt-12 pb-32">
        <PageHeader
          count={setupTotal}
          subtitle="the mise en place. everything i reach for, every day."
          title="my setup"
        />
        <SetupList groups={setupGroups} />
      </div>
    </div>
  );
}
