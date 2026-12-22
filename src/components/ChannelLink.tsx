import type { ReactNode } from "react";

type Channel = {
  label: string;
  href: string | null;
};

type ChannelLinkProps = {
  channel: Channel;
  className?: string;
  icon?: ReactNode;
  onClick?: () => void;
};

export function ChannelLink({
  channel,
  className,
  icon,
  onClick,
}: ChannelLinkProps) {
  const { href, label } = channel;

  if (!href) return null;

  return (
    <a className={className} href={href} onClick={onClick}>
      {label}
      {icon}
    </a>
  );
}
