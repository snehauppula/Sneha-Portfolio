"use client";

import ArrowNarrowLeftIcon from "@/components/ui/arrow-narrow-left-icon";
import ArrowNarrowRightIcon from "@/components/ui/arrow-narrow-right-icon";
import BookIcon from "@/components/ui/book-icon";
import CodeIcon from "@/components/ui/code-icon";
import CpuIcon from "@/components/ui/cpu-icon";
import DownloadIcon from "@/components/ui/download-icon";
import ExternalLinkIcon from "@/components/ui/external-link-icon";
import GithubIcon from "@/components/ui/github-icon";
import GmailIcon from "@/components/ui/gmail-icon";
import HistoryCircleIcon from "@/components/ui/history-circle-icon";
import InstagramIcon from "@/components/ui/instagram-icon";
import LinkedinIcon from "@/components/ui/linkedin-icon";
import MailFilledIcon from "@/components/ui/mail-filled-icon";
import MapPinIcon from "@/components/ui/map-pin-icon";
import SendIcon from "@/components/ui/send-icon";
import SparklesIcon from "@/components/ui/sparkles-icon";
import TerminalIcon from "@/components/ui/terminal-icon";
import TwitterXIcon from "@/components/ui/twitter-x-icon";
import UserIcon from "@/components/ui/user-icon";
import type { AnimatedIconProps } from "@/components/ui/types";
import { type ComponentType, useEffect, useState } from "react";

export const hoverIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  x: TwitterXIcon,
  mail: MailFilledIcon,
  gmail: GmailIcon,
  send: SendIcon,
  download: DownloadIcon,
  user: UserIcon,
  arrowRight: ArrowNarrowRightIcon,
  arrowLeft: ArrowNarrowLeftIcon,
  external: ExternalLinkIcon,
  mapPin: MapPinIcon,
  code: CodeIcon,
  sparkles: SparklesIcon,
  terminal: TerminalIcon,
  cpu: CpuIcon,
  history: HistoryCircleIcon,
  book: BookIcon,
} as const;

export type HoverIconName = keyof typeof hoverIcons;

export function HoverIcon({
  name,
  size = 20,
  className = "cursor-inherit",
  ...props
}: AnimatedIconProps & { name: HoverIconName }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const Icon = hoverIcons[name] as ComponentType<AnimatedIconProps>;
  if (!mounted) {
    return (
      <span
        aria-hidden
        className={className}
        style={{ width: size, height: size, display: "inline-block" }}
      />
    );
  }
  return <Icon size={size} className={className} aria-hidden {...props} />;
}
