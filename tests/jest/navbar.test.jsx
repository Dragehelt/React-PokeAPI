// SNAPSHOT TESTING (GIR FEILMELDING, BLE IKKE HELT FERDIG)

import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Navbar from "../../src/components/Navbar";

test("Navbar matcher snapshot", () => {
  const { container } = render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  expect(container).toMatchSnapshot();
});