import { Motion } from "@/components/motion";

/**
 * Re-mounts on every navigation, so each page fades in as it arrives.
 * <Motion /> sits after the page so that it only runs once the page above it
 * has hydrated (it adds attributes to that markup).
 */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-enter">
      {children}
      <Motion />
    </div>
  );
}
