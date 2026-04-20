import { render, fireEvent } from "@testing-library/react";
import * as React from "react";
import "jest-styled-components";
import { TabsetProps } from "../Tabset";
import { Tab, Tabset } from "../Tabset";

function renderComponent(props: Partial<TabsetProps> = {}) {
  const defaultProps: TabsetProps = {
    tabs: [
      { name: "Connections" },
      { name: "Postings" },
      { name: "Notifications" },
    ],
    setActiveTab: () => {},
    active: 2,
  };
  return render(<Tabset {...defaultProps} {...props} />);
}

describe("Tabset", () => {
  it("Switches to the correct tab when clicked", () => {
    let activeTab: number = 0;
    const setActiveTab = jest.fn((tabIndex: number) => {
      activeTab = tabIndex;
    });

    const component = renderComponent({
      setActiveTab: setActiveTab,
      active: activeTab,
    });

    const tabContainer = component.container.querySelector("#tab-container-0");
    tabContainer && fireEvent.click(tabContainer);

    expect(activeTab).toBe(0);
  });
});
