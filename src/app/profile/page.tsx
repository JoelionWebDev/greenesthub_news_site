import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import ProfileLoader from "./ProfileLoader";

export const metadata: Metadata = {
  title: "My profile",
  description: "Your Greennest Hub profile — your name, bio, location and your forum topics and replies.",
  alternates: { canonical: `${SITE_URL}/profile` },
  robots: { index: false, follow: false },
};

// Static page: the signed-out shell is rendered at build time and the
// session check happens in the browser (ProfileLoader), so the page
// costs zero function invocations per view. The old per-request render
// (connection() + server-side session/profile reads) burned one
// invocation per profile view. Signed-in farmers briefly see the
// signed-out shell until the browser check resolves.
export default function ProfilePage() {
  return (
    <div className="wrap">
      <ProfileLoader />
    </div>
  );
}
