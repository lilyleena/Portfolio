import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function GithubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
      />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15A2.5 2.5 0 0 1 4.5 2ZM7.1 9.5h-2.6V19h2.6V9.5ZM5.8 5.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM19.5 13.4c0-2.5-1.3-4.1-3.5-4.1-1.1 0-1.9.5-2.4 1.3V9.5h-2.6V19h2.6v-5.1c0-1.3.6-2.1 1.7-2.1 1 0 1.5.7 1.5 2.1V19h2.7v-5.6Z"
      />
    </svg>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M21.9 3.4a1 1 0 0 0-1-.2L2.5 10.3a1 1 0 0 0 .1 1.9l4.6 1.5 1.8 5.6a1 1 0 0 0 1.6.4l2.6-2.4 4.6 3.4a1 1 0 0 0 1.6-.6l3.2-16.2a1 1 0 0 0-.7-1.1ZM9.7 13.3l7.6-5.4-5.9 6.5-.3 2.6-1.4-3.7Z" />
    </svg>
  );
}

const icons: Record<string, ComponentType<IconProps>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Telegram: TelegramIcon,
  Email: Mail,
};

export function ContactIcon({ label, ...props }: IconProps & { label: string }) {
  const Icon = icons[label] ?? Mail;
  return <Icon {...props} />;
}
