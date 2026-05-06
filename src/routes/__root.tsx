import { Outlet, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import logoUrl from "../assets/logo.png";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LoadingReveal } from "@/components/LoadingReveal";
import { Toaster } from "@/components/ui/sonner";
import { NotFound } from "@/components/NotFound";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Alex Chen — Software Engineer" },
      {
        name: "description",
        content:
          "Alex Chen is a software engineer crafting refined, scalable digital products with care and clarity.",
      },
      { name: "author", content: "Alex Chen" },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:title", content: "Alex Chen — Software Engineer" },
      {
        property: "og:description",
        content:
          "Software engineer crafting refined, scalable digital products with care and clarity.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", href: logoUrl },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <LoadingReveal />
      <Navbar />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
