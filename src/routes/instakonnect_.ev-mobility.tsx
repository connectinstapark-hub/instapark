import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/instakonnect_/ev-mobility")({
  beforeLoad: () => { throw redirect({ to: "/instakonnect", statusCode: 301 }); },
});
