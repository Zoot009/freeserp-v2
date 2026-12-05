import { ChannelPage, channelMetadata } from "@/components/ai-chat/ChannelLanding";
import { CHANNELS } from "@/components/ai-chat/channels";

// freeserp.com/instagram-ai-chatbot: organic landing page (indexed). Copy in components/ai-chat/channels.ts.

export const revalidate = 300;
export const metadata = channelMetadata(CHANNELS.instagram);

export default function Page() {
  return <ChannelPage c={CHANNELS.instagram} />;
}
