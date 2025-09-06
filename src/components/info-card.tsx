import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type LucideIcon } from "lucide-react";

interface InfoCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  details?: string;
}

export function InfoCard({ title, value, icon: Icon, details }: InfoCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-primary">{value}</div>
        {details && <p className="text-xs text-muted-foreground">{details}</p>}
      </CardContent>
    </Card>
  );
}
