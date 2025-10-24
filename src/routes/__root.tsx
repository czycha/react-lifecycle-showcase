import { createRootRoute, Outlet } from "@tanstack/react-router";
import * as React from "react";
import { Nav } from "@/components/Nav";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <div className="flex flex-col min-h-screen pb-4 pt-16 mx-8 gap-8">
        <main className="max-w-screen-md mx-auto flex-1 w-full">
          <Outlet />
        </main>
        <Nav />
      </div>
    </React.Fragment>
  );
}
