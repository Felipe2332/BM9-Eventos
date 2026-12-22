import type { ReactNode } from "react";

type Channel = {
  label: string;
  href: string | null;
};

type ChannelLinkProps = {
  channel: Channel;
  className?: string;
  pendingHref?: string;
  icon?: ReactNode;
  onClick?: () => void;
};

export function ChannelLink({
  channel,
  className,
  pendingHref,
  icon,
  onClick,
}: ChannelLinkProps) {
  const { href, label } = channel;

  if (href) {
    return (
      <a className={className} href={href} onClick={onClick}>
        {label}
        {icon}
      </a>
    );
  }

  if (pendingHref) {
    return (
      <a
        aria-label={`${label} — informações de contato`}
        className={className}
        href={pendingHref}
        onClick={onClick}
      >
        {label}
        {icon}
      </a>
    );
  }

  return (
    <span
      aria-disabled="true"
      aria-label={`${label}, canal oficial a confirmar`}
      className={className}
      role="link"
      title="Canal oficial a confirmar"
    >
      {label}
      {icon}
    </span>
  );
}
