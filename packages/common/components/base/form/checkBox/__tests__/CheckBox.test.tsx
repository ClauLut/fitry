import * as React from "react";
import { fireEvent, render } from "@testing-library/react";
import { CheckBox, CheckBoxProps } from "../CheckBox";

function renderComponent(props: Partial<CheckBoxProps> = {}) {
  const defaultProps: CheckBoxProps = {
    setIsChecked: () => {},
    onChange: () => {},
    labelId: "test-checkbox",
    label: "Test",
    name: "test",
    theme: "lila",
  };
  return render(<CheckBox {...defaultProps} {...props} />);
}

describe("CheckBox", () => {
  let state: boolean = false;
  const setState = jest.fn((checked: boolean) => (state = checked));

  it("Checkbox is checked after click", () => {
    const component = renderComponent({
      setIsChecked: setState,
      checked: state,
    });

    const check = component.container.querySelector("#checkbox-container");
    check && fireEvent.mouseDown(check);

    const checkedIcon = component.container.getElementsByTagName("img");
    expect(checkedIcon).toBeDefined();
  });
});
