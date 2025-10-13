import { Header } from "@/components/layout/header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { achievementIcons } from "@/lib/utils";
import { achievements } from "@/lib/placeholder-data";
import { Droplet, Heart, Leaf, Star, Sun, LucideIcon } from "lucide-react";

const iconMap: { [key: string]: LucideIcon } = {
  leaf: Leaf,
  droplet: Droplet,
  sun: Sun,
  star: Star,
  heart: Heart,
};


export default function AchievementsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header title="Achievements" />
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto grid max-w-6xl gap-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => {
                const Icon = iconMap[achievement.icon] || Leaf;
                return (
                    <Card key={achievement.id} className="flex flex-col items-center justify-center p-6 text-center">
                        <div className="mb-4 flex size-24 items-center justify-center rounded-full bg-primary/10">
                            <Icon className="size-12 text-primary" />
                        </div>
                        <CardHeader className="p-0">
                            <CardTitle className="font-headline text-2xl">{achievement.name}</CardTitle>
                            <CardDescription>Earned on {achievement.dateEarned}</CardDescription>
                        </CardHeader>
                        <CardContent className="mt-4 p-0">
                            <p className="text-muted-foreground">{achievement.description}</p>
                        </CardContent>
                    </Card>
                )
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
