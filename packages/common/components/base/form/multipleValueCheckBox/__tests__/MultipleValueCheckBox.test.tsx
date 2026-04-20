import { render, fireEvent, getByText } from "@testing-library/react";
import * as React from "react";
import {
  MultipleValueCheckBox,
  MultipleValueCheckBoxProps,
} from "../MultipleValueCheckBox";
import "jest-styled-components";
import userEvent from "@testing-library/user-event";

jest.mock("fs");

function renderComponent(props: Partial<MultipleValueCheckBoxProps> = {}) {
  const defaultProps: MultipleValueCheckBoxProps = {
    value: "",
    onChange: () => {},
    label: "label checkbox",
    options: [
      { label: "test-1", value: "value-test-1" },
      { label: "test-2", value: "value-test-2" },
    ],
    type: "text",
    labelId: "djlsk",
    name: "test-component",
  };
  return render(<MultipleValueCheckBox {...defaultProps} {...props} />);
}

describe("MultipleValueCheckBox", () => {
  let state: string[] | string = [];
  const setState = jest.fn((input: string | string[]) => (state = input));

  it("opens dropdown if you click on the form element", () => {
    const component = renderComponent({ onChange: setState, value: state });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).toBeDefined();
  });
  it("changes value by clicking on dropdown item", () => {
    const component = renderComponent({ onChange: setState, value: state });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).not.toBeNull();
    const optionListItems = popup?.getElementsByTagName("button");
    expect(optionListItems).not.toBeNull();
    if (optionListItems && optionListItems[0]) {
      fireEvent.click(optionListItems[0]);
      expect(state).toStrictEqual(["value-test-1"]);
    }
  });
  it("deselects value by clicking on dropdown item if it is checked", () => {});
  const component = renderComponent({ onChange: setState, value: state });
  const container = component.container.querySelector(
    "#multiple-value-checkbox-container-test-component"
  );
  container && fireEvent.mouseDown(container);
  const popup = component.container.querySelector("#popup-test-component");
  expect(popup).not.toBeNull();
  const optionListItems = popup?.getElementsByTagName("button");
  if (optionListItems && optionListItems[0]) {
    fireEvent.click(optionListItems[0]);
    expect(state).toStrictEqual(["value-test-1"]);
    fireEvent.click(optionListItems[0]);
    expect(state).toStrictEqual([]);
  }
  it("selects multiple value by clicking on multiple items", () => {
    const component = renderComponent({ onChange: setState, value: state });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).not.toBeNull();
    const optionListItems = popup?.getElementsByTagName("button");
    if (optionListItems && optionListItems[0] && optionListItems[1]) {
      fireEvent.click(optionListItems[0]);
      expect(state).toStrictEqual(["value-test-1"]);
      fireEvent.click(optionListItems[1]);
      expect(state).toStrictEqual(["value-test-1", "value-test-2"]);
    }
  });
  it("removes value of the selected items list when x is clicked inside of the tag", () => {
    const component = renderComponent({ onChange: setState, value: state });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).not.toBeNull();
    const optionListItems = popup?.getElementsByTagName("button");
    if (optionListItems && optionListItems[0] && optionListItems[1]) {
      fireEvent.click(optionListItems[0]);
      fireEvent.click(optionListItems[1]);
      const closeButton1 = component.container.querySelector(
        "#close-button-test-1"
      );
      closeButton1 && fireEvent.click(closeButton1);
      expect(state).toStrictEqual(["value-test-2"]);
    }
  });
});

describe("MultipleValueCheckBox with Select All ", () => {
  let state: string[] | string = [];
  const setState = jest.fn((input: string | string[]) => (state = input));
  it("selects all items by clicking on select all", () => {
    const component = renderComponent({
      onChange: setState,
      value: state,
      enableSelectAll: true,
    });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).not.toBeNull();
    const selectAllCheckbox = component.getByRole("button", {
      name: "Select All",
    });
    expect(selectAllCheckbox).not.toBeNull();
    selectAllCheckbox && fireEvent.click(selectAllCheckbox);
    expect(state).toStrictEqual(["value-test-1", "value-test-2"]);
    selectAllCheckbox && fireEvent.click(selectAllCheckbox);
    expect(state).toStrictEqual([]);
  });
  it("removes all items by clicking on select all if it is already checked", () => {});
});

describe("MultipleValueCheckBox with Custom Input", () => {
  let state: string[] | string = [];
  const setState = jest.fn((input: string | string[]) => (state = input));

  it("filters option by user input", async () => {
    const component = renderComponent({
      onChange: setState,
      value: state,
      withCustomInput: true,
    });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).not.toBeNull();
    const customInputField = component.getByRole("textbox", {
      name: "Custom User Input for label checkbox",
    });
    expect(customInputField).not.toBeNull();
    const user = await userEvent.setup({ delay: null });
    customInputField && (await user.type(customInputField, "test-1"));
    const optionListItems = popup?.getElementsByTagName("button");
    expect(optionListItems?.length).toBe(1);
    await user.clear(customInputField);
    await user.type(customInputField, "test-");
    expect(optionListItems?.length).toBe(2);
  });
});

describe("MultipleValueCheckBox with Custom Input and Creating Tag on Blur", () => {
  let state: string[] | string = [];
  const setState = jest.fn((input: string | string[]) => (state = input));
  it("adds a custom tag on blur", async () => {
    const component = renderComponent({
      onChange: setState,
      value: state,
      withCustomInput: true,
      createCustomTagOnBlur: true,
    });
    const container = component.container.querySelector(
      "#multiple-value-checkbox-container-test-component"
    );
    container && fireEvent.mouseDown(container);
    const popup = component.container.querySelector("#popup-test-component");
    expect(popup).not.toBeNull();
    const customInputField = component.getByRole("textbox", {
      name: "Custom User Input for label checkbox",
    });
    expect(customInputField).not.toBeNull();
    const user = await userEvent.setup({ delay: null });
    customInputField && (await user.type(customInputField, "custom-tag"));

    fireEvent.focusOut(customInputField);
    expect(state).toStrictEqual(["custom-tag"]);
    const customTag = component.container.querySelector(
      "#close-button-custom-tag"
    );
    expect(customTag).not.toBeNull();
  });

  describe("initial state test", () => {
    let state: string[] | string = ["test", "test-2"];
    const setState = jest.fn((input: string | string[]) => (state = input));
    it("checks if initial values are displayed", async () => {
      const component = renderComponent({
        onChange: setState,
        value: state,
        initialOptionValues: [
          { value: "test", label: "test" },
          { value: "test-2", label: "test-2" },
        ],
        withCustomInput: true,
        createCustomTagOnBlur: true,
      });
      const test = component.container.querySelector("#close-button-test");
      const test2 = component.container.querySelector("#close-button-test-2");
      component.debug();
      expect(test).not.toBeNull();
      expect(test2).not.toBeNull();
    });
  });
});
