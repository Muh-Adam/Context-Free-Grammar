import { notFound } from "next/navigation";
import { ROOMS, ROOM_BY_ID } from "@/lib/rooms";
import { RoomView } from "@/components/RoomView";

export function generateStaticParams() {
  return ROOMS.map((r) => ({ id: r.id }));
}

export default async function RoomPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!ROOM_BY_ID[id]) notFound();
  return <RoomView roomId={id} />;
}
