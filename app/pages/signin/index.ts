import { Request, Response, redirect, session } from "@elements/app";
import html, { DemoLogin } from "./template";

/** The accounts the seed creates. */
const DEMO_LOGINS: DemoLogin[] = [
  { name: "Maya Okafor", role: "Manager", email: "maya@example.com", password: "pallet-demo" },
  { name: "Leo Park", role: "Staff", email: "leo@example.com", password: "pallet-demo" },
];

export default function route(req: Request, res: Response) {
  if (session.isLoggedIn()) {
    redirect("/");
    return;
  }

  return new html({ demoLogins: DEMO_LOGINS });
}
