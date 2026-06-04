import type { OperationListItem } from "app/db/operations.server";

type HomeOperationsTableProps = {
  operations: OperationListItem[];
};

function formatDate(value: string | null) {
  if (!value) return "N/A";

  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function formatScheduledValue(operation: OperationListItem) {
  if (
    operation.status === "PENDING" &&
    operation.scheduledAt &&
    Math.abs(
      new Date(operation.scheduledAt).getTime() -
        new Date(operation.createdAt).getTime(),
    ) <= 60_000
  ) {
    return "Now";
  }

  return formatDate(operation.scheduledAt);
}

function getStatusTone(status: string) {
  switch (status) {
    case "COMPLETED":
      return "success";
    case "SCHEDULED":
      return "warning";
    case "RUNNING":
      return "info";
    case "FAILED":
      return "critical";
    case "CANCELED":
      return "neutral";
    default:
      return "neutral";
  }
}

function formatStatus(status: string) {
  return status
    .toLowerCase()
    .split("_")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

function formatOperationType(type: string) {
  return type
    .toLowerCase()
    .split("_")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

export function HomeOperationsTable({
  operations,
}: HomeOperationsTableProps) {
  return (
    <s-section>
      <div id="operations-table" style={{ marginBottom: "12px" }}>
        <s-heading>All operations</s-heading>
        <s-paragraph>
          A full list of operations fetched for the current shop.
        </s-paragraph>
      </div>

      {operations.length ? (
        <s-section padding="none">
          <s-table>
            <s-table-header-row>
              <s-table-header listSlot="primary">Operation</s-table-header>
              <s-table-header listSlot="inline">Status</s-table-header>
              <s-table-header listSlot="labeled">Scheduled</s-table-header>
              <s-table-header listSlot="labeled">Revert</s-table-header>
              <s-table-header listSlot="labeled">Created</s-table-header>
            </s-table-header-row>
            <s-table-body>
              {operations.map((operation) => (
                <s-table-row key={operation.id}>
                  <s-table-cell>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <strong>{operation.name || "Untitled operation"}</strong>
                      <span style={{ color: "#64748b" }}>
                        {formatOperationType(operation.type)}
                      </span>
                    </div>
                  </s-table-cell>
                  <s-table-cell>
                    <s-badge tone={getStatusTone(operation.status)}>
                      {formatStatus(operation.status)}
                    </s-badge>
                  </s-table-cell>
                  <s-table-cell>{formatScheduledValue(operation)}</s-table-cell>
                  <s-table-cell>{formatDate(operation.revertAt)}</s-table-cell>
                  <s-table-cell>{formatDate(operation.createdAt)}</s-table-cell>
                </s-table-row>
              ))}
            </s-table-body>
          </s-table>
        </s-section>
      ) : (
        <s-section>
          <s-box padding="large">
            <s-stack gap="small">
              <s-heading>No operations yet</s-heading>
              <s-paragraph>
                Create your first operation to start tracking scheduled and
                completed bulk edits.
              </s-paragraph>
              <s-button href="/app/operations/new" variant="primary">
                Create new operation
              </s-button>
            </s-stack>
          </s-box>
        </s-section>
      )}
    </s-section>
  );
}
