import type { ReactNode } from "react";

type Channel = {
  label: string;
  href: string | null;
};

type ChannelLinkProps = {
  channel: Channel;
  className?: string;
  fallbackHref?: string;
  icon?: ReactNode;
  onClick?: () => void;
};

export function ChannelLink({
  channel,
  className,
  fallbackHref,
  icon,
  onClick,
}: ChannelLinkProps) {
  const { label } = channel;
  const href = channel.href ?? fallbackHref;

  if (!href) {
    return (
      <span aria-disabled="true" className={className} role="link">
        {label}
        {icon}
      </span>
    );
  }

  return (
    <a className={className} href={href} onClick={onClick}>
      {label}
      {icon}
    </a>
  );
}
