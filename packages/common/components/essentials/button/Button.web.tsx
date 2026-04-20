import React from "react";
import { TextFormat } from "../../base/textFormat/TextFormat";
import { ButtonProps } from "./ButtonProps.web";

export const Button = React.forwardRef<any,ButtonProps>(({
  text,
  className,
  onClick,
  onFocus,
  onBlur,
  disabled,
  children,
  id
}: ButtonProps, forwardRef) => {

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    onClick && onClick();
  }

  return (
    <button
      className={className}
      onClick={(e) => handleClick(e)}
      onFocus={onFocus}
      onBlur={onBlur}
      disabled={disabled}
      ref={forwardRef}
      id={id}
    >
      {text && <TextFormat type="buttonTypo">{text}</TextFormat>}
      {children}
    </button>
  );
});