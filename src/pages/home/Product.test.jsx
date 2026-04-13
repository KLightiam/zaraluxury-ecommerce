import { it, expect, describe, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Product } from "./Products";
import axios from "axios";
import userEvent from "@testing-library/user-event";

vi.mock("axios");

describe("Product component", () => {
  it("displays product details correctly", () => {
    const product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    const loadCartMock = vi.fn();

    render(<Product product={product} loadCart={loadCartMock} />);

    expect(
      screen.getByText("Black and Gray Athletic Cotton Socks - 6 Pairs"),
    ).toBeInTheDocument();

    expect(screen.getByText("$10.90")).toBeInTheDocument();

    expect(screen.getByTestId("product-image")).toHaveAttribute(
      "src",
      "images/products/athletic-cotton-socks-6-pairs.jpg",
    );

    expect(screen.getByTestId("product-rating-stars")).toHaveAttribute(
      "src",
      "images/ratings/rating-45.png",
    );

    expect(screen.getByText("87")).toBeInTheDocument();
  });

  it("adds a product to the cart with the selected quantity", async () => {
    const product = {
      id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      image: "images/products/athletic-cotton-socks-6-pairs.jpg",
      name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
      rating: {
        stars: 4.5,
        count: 87,
      },
      priceCents: 1090,
      keywords: ["socks", "sports", "apparel"],
    };

    const loadCartMock = vi.fn();
    axios.post.mockResolvedValueOnce({});
    render(<Product product={product} loadCart={loadCartMock} />);

    const user = userEvent.setup();

    // Simulate clicking the "Add to Cart" button
    const addToCartButton = screen.getByTestId("add-to-cart-button");
    await user.click(addToCartButton);

    // Assert that axios.post was called with the correct parameters
    expect(axios.post).toHaveBeenCalledWith("/api/cart-items", {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 1,
    });
    // await loadCartMock();
    expect(loadCartMock).toHaveBeenCalled();
  });
});
