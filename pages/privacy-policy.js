import Layout from "@/components/layout/Layout";
import PrivacyPageWrapper from "@/components/privacy-policy/PrivacyPageWrapper";
import { headStart, head, after, mainStyles, scripts } from "@/components/privacy-policy/page";

export default function PrivacyPolicyPage() {
  return (
    <Layout
      path="/privacy-policy"
      title="Privacy Policy - Makerspace Masters"
      description="Privacy Policy for Makerspace Masters. Learn how we collect, use, store, and protect personal data across our operations in India, USA, and UAE."
      headStart={headStart}
      head={head}
      after={after}
      scripts={scripts}
    >
      <PrivacyPageWrapper />
    </Layout>
  );
}
