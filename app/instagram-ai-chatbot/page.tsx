import { ChannelPage, channelMetadata } from "@/components/ai-chat/ChannelLanding";
import { CHANNELS } from "@/components/ai-chat/channels";
import { withSeoMeta } from "@/lib/seoMeta";

// freeserp.com/instagram-ai-chatbot: organic landing page (indexed). Copy in components/ai-chat/channels.ts.

export const revalidate = 300;
const baseMetadata = channelMetadata(CHANNELS.instagram);

export async function generateMetadata() {
  return withSeoMeta("/instagram-ai-chatbot", baseMetadata);
}

export default function Page() {
  return <ChannelPage c={CHANNELS.instagram} />;
}
