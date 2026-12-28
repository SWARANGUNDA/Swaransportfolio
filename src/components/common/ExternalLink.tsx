import React from 'react';
import { isSafeExternalUrl } from '../../utils/links';

interface ExternalLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  children: React.ReactNode;
}

export const ExternalLink: React.FC<ExternalLinkProps> = ({
  href,
  children,
  rel,
  target,
  ...rest
}) => {
  if (!isSafeExternalUrl(href)) return null;

  return (
    <a
      href={href}
      target={target ?? '_blank'}
      rel={rel ?? 'noopener noreferrer'}
      {...rest}
    >
      {children}
    </a>
  );
};
