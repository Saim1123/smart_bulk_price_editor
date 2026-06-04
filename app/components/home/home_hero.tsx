type HomeHeroProps = {
  onRunPending: () => void;
  isRunning: boolean;
};

export function HomeHero({ onRunPending, isRunning }: HomeHeroProps) {
  return (
    <s-section>
      <s-grid
        gridTemplateColumns="minmax(0, 2fr) minmax(240px, 1fr)"
        gap="large"
      >
        <s-stack gap="small">
          <s-heading>Smart Bulk Price Editor</s-heading>
          <s-paragraph>
            Create scheduled price changes, monitor completed jobs, and see
            which operations have already been reverted from one place.
          </s-paragraph>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <s-button href="/app/operations/new" variant="primary">
              Create new operation
            </s-button>
          </div>
        </s-stack>
      </s-grid>
    </s-section>
  );
}
