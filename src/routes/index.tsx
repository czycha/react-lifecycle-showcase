import { createFileRoute } from "@tanstack/react-router";
import { BugIcon, EyeIcon, MousePointer } from "lucide-react";
import { useState } from "react";
import TRC1 from "@/assets/trc-1.png";
import TRC2 from "@/assets/trc-2.png";
import { Button } from "@/components/ui/button";
import {
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
  Card as ShadCard,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useLifecycleLogger } from "@/hooks/useLifecycleLogger";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  return (
    <div className="flex flex-col justify-center h-full gap-4">
      <h1 className="text-6xl font-bold">React Lifecycle</h1>
      <Separator orientation="horizontal" />
      <p className="text-muted-foreground">
        <strong>The React Lifecycle</strong> is the process of how React updates
        the UI. Here's a snippet from React's documentation:
      </p>
      <p>
        Imagine that your components are cooks in the kitchen, assembling tasty
        dishes from ingredients. In this scenario, React is the waiter who puts
        in requests from customers and brings them their orders. This process of
        requesting and serving UI has three steps:
      </p>
      <ol className=" ml-6 list-decimal [&>li]:mt-2">
        <li>
          Triggering a render (delivering the guest’s order to the kitchen)
        </li>
        <li>Rendering the component (preparing the order in the kitchen)</li>
        <li>Committing to the DOM (placing the order on the table)</li>
      </ol>
      <img src={TRC1} alt="TRC1" />
      <img src={TRC2} alt="TRC2" />
      <Separator orientation="horizontal" />
      <ToggleGroup
        type="multiple"
        variant="outline"
        value={selectedFeatures}
        onValueChange={setSelectedFeatures}
      >
        <ToggleGroupItem value="card">
          <EyeIcon />
          Card
        </ToggleGroupItem>
        <ToggleGroupItem value="debugger">
          <BugIcon />
          Debugger
        </ToggleGroupItem>
      </ToggleGroup>
      {selectedFeatures.includes("card") && (
        <Card debuggerEnabled={selectedFeatures.includes("debugger")} />
      )}
    </div>
  );
}

function Card({ debuggerEnabled }: { debuggerEnabled: boolean }) {
  useLifecycleLogger("Card", debuggerEnabled);
  const [isPink, setIsPink] = useState(false);

  return (
    <ShadCard className={cn(isPink && "border-pink-500 text-pink-500")}>
      <CardHeader>
        <CardTitle>Card</CardTitle>
        <CardDescription className={cn(isPink && "text-pink-500")}>
          Click me to turn me pink!
        </CardDescription>
        <CardAction>
          <Button onClick={() => setIsPink((current) => !current)}>
            <MousePointer />
          </Button>
        </CardAction>
      </CardHeader>
    </ShadCard>
  );
}
