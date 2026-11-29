import { Link } from "react-router-dom";
import { Moon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function SosLaunchCard() {
  return (
    <Card className="velar-card">
      <CardContent className="p-6 flex flex-col gap-4 h-full justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Moon className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-foreground">Attack Mode</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            A dark, low-light screen for use during an attack. One tap records the start time; details can be added once symptoms ease.
          </p>
        </div>
        <Button asChild size="lg" className="w-full">
          <Link to="/sos">Start attack mode</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
