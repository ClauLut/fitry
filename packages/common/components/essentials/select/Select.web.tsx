import React from "react";
import { SelectProps } from "./SelectProps.web";

export const Select = React.forwardRef<any, SelectProps>(
  ({ value, ...props }: SelectProps, forwardRef) => {
    const [selectValue, setSelectValue] = React.useState<any>(value);

    return (
      <select
        data-testid="select-dropdown"
        ref={forwardRef}
        multiple={props.multiple}
        name={props.name}
        className={props.className}
        value={selectValue}
        onChange={(e) => setSelectValue(e.target.value)}
        aria-labelledby={"label-" + props.name}
      >
        {props.options.map((option, index) => {
          const isSelected = Array.isArray(value)
            ? value.find((curr) => curr == option.value)
              ? true
              : false
            : value == option.value;
          //TODO add right value ot select "value|..." and not as selected to <option>
          return (
            <option
              key={"option-key" + index}
              value={option.value}
              role="option"
            >
              {option.label}
            </option>
          );
        })}
      </select>
    );
  }
);
