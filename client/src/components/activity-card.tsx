import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Target, BookOpen } from "lucide-react";

interface ActivityCardProps {
  id: string;
  title: string;
  thumbnail: string;
  difficulty: "easy" | "medium" | "hard";
  duration: number;
  completionRate?: number;
  onClick?: () => void;
}

const difficultyColors = {
  easy: "bg-chart-2 text-white",
  medium: "bg-chart-4 text-white",
  hard: "bg-destructive text-destructive-foreground",
};

export function ActivityCard({
  id,
  title,
  thumbnail,
  difficulty,
  duration,
  completionRate,
  onClick,
}: ActivityCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Card
      className="hover-elevate active-elevate-2 cursor-pointer overflow-hidden transition-all"
      onClick={onClick}
      data-testid={`card-activity-${id}`}
    >
      <CardHeader className="p-0">
        <div className="aspect-video relative overflow-hidden rounded-t-xl bg-muted flex items-center justify-center">
          {imageError || !thumbnail ? (
            <BookOpen className="h-16 w-16 text-muted-foreground/40" />
          ) : (
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={() => setImageError(true)}
            />
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-4 line-clamp-2">{title}</h3>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={difficultyColors[difficulty]} data-testid={`badge-difficulty-${id}`}>
            {difficulty}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{duration} min</span>
          </div>
          {completionRate !== undefined && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Target className="h-3 w-3" />
              <span>{completionRate}% complete</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
