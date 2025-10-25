import { useQuery } from "@tanstack/react-query";
import { type Donation } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Trophy, Medal, Award, Heart } from "lucide-react";
import { format } from "date-fns";

export function DonationLeaderboard() {
  const { data: leaderboard, isLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations/leaderboard"],
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 bg-muted/30 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (!leaderboard || leaderboard.length === 0) {
    return (
      <Card className="p-8 text-center">
        <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">
          Be the first to support Project V8!
        </p>
      </Card>
    );
  }

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 1:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 2:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{index + 1}</span>;
    }
  };

  return (
    <div className="space-y-3">
      {leaderboard.map((donation, index) => (
        <Card
          key={donation.id}
          className={`p-4 hover-elevate transition-all ${
            index < 3 ? "border-primary/30" : ""
          }`}
          data-testid={`leaderboard-item-${index}`}
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-8 flex items-center justify-center">
              {getRankIcon(index)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="font-semibold text-foreground truncate" data-testid={`donor-name-${index}`}>
                  {donation.donorName}
                </p>
                <p className="font-bold text-primary flex-shrink-0" data-testid={`donor-amount-${index}`}>
                  ${parseFloat(donation.amount).toFixed(2)}
                </p>
              </div>

              {donation.message && (
                <p className="text-sm text-muted-foreground italic truncate mb-1" data-testid={`donor-message-${index}`}>
                  "{donation.message}"
                </p>
              )}

              <p className="text-xs text-muted-foreground">
                {format(new Date(donation.createdAt), "MMM dd, yyyy")}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
