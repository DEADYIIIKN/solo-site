"use client";

import { usePathname } from "next/navigation";
import { Component, useEffect, type ReactNode } from "react";

import { HomeInitialServices } from "./home-initial-services";
import type { serviceSummaries } from "./service-summaries";

type Props = { children: ReactNode; fallback: ReactNode };

// Loaded by the layout, independently of the service page's client entry.
class ChunkBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(error: unknown) {
    if (!(error instanceof Error) || error.name !== "ChunkLoadError") throw error;
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main data-chunk-recovery="" className="app-main overflow-x-clip">{this.props.fallback}</main>;
  }
}

type Services = typeof serviceSummaries;

function ServiceSummary({ service }: { service: Services[keyof Services] }) {
  return (
    <article data-service-summary className="min-h-screen bg-[#0d0300] text-white">
      <div className="mx-auto max-w-[1160px] px-6 py-12 sm:py-20">
        <a className="home-service-link" href="/#services-section">СОЛО · Все услуги</a>
        <h1 className="mt-12 text-3xl leading-tight sm:text-6xl">
          <i>{service.italic}</i>{" "}<strong>{service.title}</strong>
        </h1>
        <p className="mt-6 max-w-lg">{service.description}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {service.points.map(point => <li key={point}>{point}</li>)}
        </ul>
        <address className="mt-8 flex flex-wrap gap-4 not-italic">
          <a className="home-service-link" href={service.tel}>{service.phone}</a>
          <a className="home-service-link" href={`mailto:${service.email}`}>{service.email}</a>
        </address>
      </div>
    </article>
  );
}

export function ServiceStartupBoundary({ children, services, showServices = true }: { showServices?: boolean; children: ReactNode; services: Services }) {
  const pathname = usePathname();
  useEffect(() => { document.documentElement.dataset.siteReady = ""; }, []);
  // Never import the interactive service tree (including next/image) into this boundary.
  const service = pathname === "/services/vertical-video" || pathname === "/services/reklamnye-roliki"
    ? services?.[pathname]
    : undefined;
  const recovery = pathname === "/" && showServices
    ? <HomeInitialServices />
    : service ? <ServiceSummary service={service} /> : null;
  if (!recovery) return children;
  return <ChunkBoundary key={pathname} fallback={recovery}>{children}</ChunkBoundary>;
}
