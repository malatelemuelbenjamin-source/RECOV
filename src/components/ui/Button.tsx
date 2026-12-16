import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import { Link, type LinkProps } from 'react-router-dom';
import { buttonClassName, type ButtonStyleOptions } from './button-styles';

interface SharedButtonProps extends ButtonStyleOptions {
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
}

type ButtonAsButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
    to?: undefined;
    isLoading?: boolean;
  };

type ButtonAsAnchorProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & {
    href: string;
    to?: undefined;
  };

type ButtonAsLinkProps = SharedButtonProps &
  Omit<LinkProps, 'className' | 'children' | 'to'> & {
    to: string;
    href?: undefined;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  if (typeof props.to === 'string') {
    const { variant = 'primary', size = 'md', leftIcon, rightIcon, children, className, to, ...linkProps } = props;

    return (
      <Link {...linkProps} to={to} className={buttonClassName({ variant, size, className })}>
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </Link>
    );
  }

  if (typeof props.href === 'string') {
    const { variant = 'primary', size = 'md', leftIcon, rightIcon, children, className, href, ...anchorProps } =
      props;

    return (
      <a {...anchorProps} href={href} className={buttonClassName({ variant, size, className })}>
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </a>
    );
  }

  const {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    children,
    className,
    disabled,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={buttonClassName({ variant, size, className })}
    >
      {isLoading ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : leftIcon}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
