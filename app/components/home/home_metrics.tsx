import type { OperationOverview } from "app/db/operations.server";

type MetricCardProps = {
  label: string;
  value: number;
};

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <s-stack>
      <s-heading>{label}</s-heading>
      <s-text>{value}</s-text>
    </s-stack>
  );
}

type HomeMetricsProps = {
  overview: OperationOverview;
};

export function HomeMetrics({ overview }: HomeMetricsProps) {
  return (
    <s-section>
      <s-grid gridTemplateColumns="repeat(4, 1fr)" gap="base">
        <s-grid-item>
          <MetricCard label="Total operations" value={overview.total} />
        </s-grid-item>
        <s-grid-item>
          <MetricCard label="Completed" value={overview.completed} />
        </s-grid-item>
        <s-grid-item>
          <MetricCard label="Reverted" value={overview.reverted} />
        </s-grid-item>
        <s-grid-item>
          <MetricCard label="Scheduled" value={overview.scheduled} />
        </s-grid-item>
      </s-grid>
    </s-section>
  );
}
