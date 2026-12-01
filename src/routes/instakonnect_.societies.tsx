import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/instakonnect_/societies")({
  beforeLoad: () => { throw redirect({ to: "/instakonnect/business", statusCode: 301 }); },
});
