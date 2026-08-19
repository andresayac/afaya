export function Link(props: React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>) {
	const external = typeof props.href === "string" && /^https?:\/\//.test(props.href);
	return <a className="hover-animation" {...props} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} />;
}
