"use client";

import { useParams } from "next/navigation";
import PlantForm from "@/components/PlantForm";
import { useDemo } from "@/lib/demoStore";

export default function EditPlantPage() {
  const params = useParams<{ id: string }>();
  const { plants } = useDemo();
  const plant = plants.find((p) => p.id === params.id);

  if (!plant) return <p className="muted">植物が見つかりませんでした。</p>;

  return (
    <div>
      <h2>{plant.name}を編集</h2>
      <PlantForm existing={plant} />
    </div>
  );
}
