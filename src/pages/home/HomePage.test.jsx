import { it, expect, describe, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import axios from "axios";
import userEvent from "@testing-library/user-event";
import { HomePage } from "./HomePage";
import { MemoryRouter } from "react-router";

vi.mock("axios");

describe("HomePage component", () => {
  let loadCartMock;

  beforeEach(() => {
    loadCartMock = vi.fn();

    axios.get.mockImplementation((url) => {
      if (url === "/api/products") {
        return Promise.resolve({
          data: [
            {
              id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
              image: "images/products/athletic-cotton-socks-6-pairs.jpg",
              name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
              rating: {
                stars: 4.5,
                count: 87,
              },
              priceCents: 1090,
              keywords: ["socks", "sports", "apparel"],
            },
            {
              id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
              image: "images/products/intermediate-composite-basketball.jpg",
              name: "Intermediate Size Basketball",
              rating: {
                stars: 4,
                count: 127,
              },
              priceCents: 2095,
              keywords: ["sports", "basketballs"],
            },
          ],
        });
      }
    });
  });

  it("displays products fetched from the API", async () => {
    render(
      <MemoryRouter>
        <HomePage cart={[]} loadCart={loadCartMock} />
      </MemoryRouter>
    );
    const productContainers = await screen.findAllByTestId("product-container");
    expect(screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs")).toBeInTheDocument();
    expect(screen.getByText("Intermediate Size Basketball")).toBeInTheDocument();
    expect(productContainers).toHaveLength(2);
    within(productContainers[0]).getByTestId("product-image");
  });
});
