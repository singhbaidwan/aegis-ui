import {
  Card,
  CardContent
} from "@/components/ui/card"

export function KpiCard({ title, value }: { title: string; value: string | number }) {
  return (
    <Card className="rounded-2xl shadow-md">
      <CardContent className="p-4">
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold">{value}</p>
      </CardContent>
    </Card>
  );
}