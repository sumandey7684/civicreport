import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import VideoBackground from "../VideoBackground/VideoBackground";
import {
  Camera,
  MapPin,
  Users,
  Shield,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

export const Hero = () => {
  const navigate = useNavigate();

  const handleReportIssue = () => {
    navigate("/report");
  };

  const handleExploreMap = () => {
    navigate("/map");
  };

  return (
    <section
      className="hero-section relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center overflow-hidden sm:min-h-[calc(100svh-4rem)]"
      aria-label="Hero section"
    >
      <VideoBackground src="/3058058-hd_1280_720_30fps.mp4" />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Value proposition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center lg:col-span-6 lg:text-left"
          >
            <Badge
              variant="outline"
              className="mb-5 border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm"
            >
              SIH 2025 Government Innovation
            </Badge>

            <h1 className="max-w-xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Empowering Citizens
              <span className="mt-1 block text-foreground">
                Building Communities
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              Report civic issues with photos and location, track progress, and
              help local teams resolve what matters in your neighborhood.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
              <Button
                size="lg"
                className="btn-civic-primary h-11 px-6 text-base"
                onClick={handleReportIssue}
                aria-label="Report Issue"
              >
                <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                Report Issue
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 border-border bg-background/80 px-6 text-base text-foreground backdrop-blur-sm hover:bg-muted"
                onClick={handleExploreMap}
                aria-label="Explore Map"
              >
                <MapPin className="mr-2 h-4 w-4" aria-hidden="true" />
                Map Explorer
              </Button>
            </div>
          </motion.div>

          {/* Role selection — subordinate to primary path */}
          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:col-span-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <div
              className="hero-role-card rounded-lg border border-border bg-card/95 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm"
              role="region"
              aria-label="Citizen Portal"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                <Users className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                Citizen Portal
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>Report civic issues with photos and location</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>Track status of your reports</span>
                </li>
              </ul>
              <Button
                className="btn-civic-primary mt-5 h-10 w-full"
                onClick={() => navigate("/report")}
                aria-label="Continue as Citizen"
              >
                Continue as Citizen
              </Button>
            </div>

            <div
              className="hero-role-card rounded-lg border border-border bg-card/95 p-5 shadow-[var(--shadow-card)] backdrop-blur-sm"
              role="region"
              aria-label="Admin Dashboard"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-secondary/10">
                <Shield className="h-5 w-5 text-secondary" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                Admin Dashboard
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>View and manage all reported issues</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span>Track resolution progress and analytics</span>
                </li>
              </ul>
              <Button
                className="mt-5 h-10 w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                onClick={() => navigate("/admin")}
                aria-label="Continue as Admin"
              >
                Continue as Admin
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <FloatingActionButton
        className="hero-mobile-fab lg:hidden"
        onClick={handleReportIssue}
      />
    </section>
  );
};
