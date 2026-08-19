import { EdgeTtsLogo } from "./icons/EdgeTtsLogo";
import { NotiAutoLogo } from "./icons/NotiAutoLogo";
import { WhatsperLogo } from "./icons/WhatsperLogo";

export type FeaturedProjectId = "whatsper" | "notiauto" | "edge-tts";

export function ProjectMark({ id }: { id: FeaturedProjectId }) {
	if (id === "whatsper") return <WhatsperLogo className="whatsper-logo" />;
	if (id === "notiauto") return <NotiAutoLogo className="notiauto-logo" />;
	return <EdgeTtsLogo className="edge-tts-logo" />;
}
