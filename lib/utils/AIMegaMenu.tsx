// components/AIMegaMenu.tsx
import { SubMenu } from "../../components/SubMenu"
import { aiUseCases, ragMenu } from "@/lib/menu"

export function AIMegaMenu() {
  return (
    <div className="grid w-[720px] grid-cols-2 gap-6">
      <SubMenu title="USE CASES" items={aiUseCases} />
      <SubMenu title="RAG" items={ragMenu} />
    </div>
  )
}
