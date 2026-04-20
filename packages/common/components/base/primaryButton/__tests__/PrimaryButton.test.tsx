import * as React from "react";
import { render, screen } from "@testing-library/react";
import { PrimaryButton } from "../PrimaryButton";

describe('PrimaryButton', () => {
    it('button is shown', () => {
        const { getByRole } = render(<PrimaryButton text={"test"} type={"primary"} size={"sm"} theme={"lila"} />);
        screen.debug(); //shows rendered DOM
        expect(getByRole("button")).toBeDefined();
    })
})
