import Image from "next/image";
import React from "react";

/**
 * Whatsper wordmark supplied by the product owner.
 * The source artwork contains its brand colors, so it is rendered unchanged.
 */
export const WhatsperLogo: React.FC<{ className?: string }> = ({ className }) => (
	<Image
		alt="Whatsper"
		className={className}
		height={203}
		priority={false}
		src="/whatsper.svg"
		unoptimized
		width={865}
	/>
);
