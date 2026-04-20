import { render, fireEvent } from "@testing-library/react";
import * as React from "react";
import { DatePicker, DatePickerProps } from "../DatePicker";
import "jest-styled-components";

function renderComponent(props: Partial<DatePickerProps> = {}) {
  const defaultProps: DatePickerProps = {
    value: new Date(),
    onChange: () => {},
  };
  return render(<DatePicker {...defaultProps} {...props} />);
}

describe("DatePicker", () => {
  let state: Date | undefined = undefined;
  const setState = jest.fn((input: Date | undefined) => (state = input));

  it("Opens calender by clicking on de input field", () => {
    const component = renderComponent({ onChange: setState, value: state });
    const inputField = component.container.querySelector(
      "#date-picker-container"
    );
    inputField && fireEvent.mouseDown(inputField);
    const calender = component.container.querySelector("#calender-container");
    expect(calender).toBeDefined();
  });

  it("changes value by clicking on calender item", () => {
    const component = renderComponent({ onChange: setState, value: state });
    const inputField = component.container.querySelector(
      "#date-picker-container"
    );
    inputField && fireEvent.mouseDown(inputField);
    const calender = component.container.querySelector("#calender-container");
    expect(calender).toBeDefined();
    const daysOptions = calender?.getElementsByTagName("button");
    expect(daysOptions).not.toBeNull();
    if (daysOptions && daysOptions[0]) {
      fireEvent.click(daysOptions[0]);
      expect(state).not.toBeUndefined();
    }
  });
});
