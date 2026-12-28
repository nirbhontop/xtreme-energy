import type {SVGProps} from 'react';

type IconProps = Omit<SVGProps<SVGSVGElement>, 'viewBox' | 'fill'>;

function StrokeIcon({d, ...props}: IconProps & {d: string}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.6}
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return <StrokeIcon d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" {...props} />;
}

export function CloseIcon(props: IconProps) {
  return <StrokeIcon d="M6 18 18 6M6 6l12 12" {...props} />;
}

export function ChevronLeftIcon(props: IconProps) {
  return <StrokeIcon d="M15.75 19.5 8.25 12l7.5-7.5" {...props} />;
}

export function ChevronRightIcon(props: IconProps) {
  return <StrokeIcon d="m8.25 4.5 7.5 7.5-7.5 7.5" {...props} />;
}
