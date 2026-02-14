// components/workflow/nodes/AINode.tsx
export function AINode({ data }) {
  return (
    <div className="rounded-lg border p-3 bg-background">
      <h4>{data.provider}</h4>
      <p>{data.model}</p>
    </div>
  )
}
