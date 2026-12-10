import Card from "./Card";

type StatCardProps = {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  containerClass: string;
  iconClass: string;
  textClass: string;
};

export default function StatCard({
  title,
  value,
  icon,
  containerClass,
  iconClass,
  textClass,
}: StatCardProps) {
  return (
    <Card className={`p-6 hover:shadow-lg transition-shadow ${containerClass}`}>
      <div className="flex items-center justify-between mb-3">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="text-sm text-foreground/60 mb-1">{title}</p>

      <p className={`text-2xl font-medium ${textClass}`}>{value}</p>
    </Card>
  );
}
