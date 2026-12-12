type ProjectOutlineProps = { label: string; steps: string[] };

export function ProjectOutline({ label, steps }: ProjectOutlineProps) {
  return (
    <div className="project-outline">
      <span>{label}</span>
      <ul>{steps.slice(0, 3).map((step) => <li key={step}>{step}</li>)}</ul>
    </div>
  );
}
