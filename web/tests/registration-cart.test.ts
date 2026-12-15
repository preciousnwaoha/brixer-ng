import { act, createElement, type AnchorHTMLAttributes } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CartProvider, useCart } from "@/components/cart/cart-provider";
import { RegisterBusinessButton } from "@/components/cart/register-business-button";
import type { CartItem } from "@/lib/commerce";

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
  useRouter: () => ({ push: navigate }),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) =>
    createElement("a", { ...props, href }, children),
}));

let root: Root;
let container: HTMLDivElement;
const storageKey = "brixer-cart-v1";

function CartContents() {
  return createElement("output", { "aria-label": "Cart contents" }, JSON.stringify(useCart().items));
}

function content() {
  return createElement(CartProvider, null, createElement(RegisterBusinessButton), createElement(CartContents));
}

function render(items: CartItem[] = []) {
  localStorage.setItem(storageKey, JSON.stringify(items));
  act(() => root.render(content()));
}

function items() {
  return JSON.parse(container.querySelector("output")!.textContent!) as CartItem[];
}

function register() {
  act(() => container.querySelector("button")!.click());
}

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  const storage = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    clear: () => storage.clear(),
  });
  localStorage.clear();
  navigate.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe("registration cart action", () => {
  it("is disabled before hydration and never adds a service without a click", () => {
    expect(renderToStaticMarkup(content())).toMatch(/<button[^>]*disabled=""/);
    render([{ serviceCode: "TIN", quantity: 2 }]);
    expect(container.querySelector("button")!.disabled).toBe(false);
    expect(items()).toEqual([{ serviceCode: "TIN", quantity: 2 }]);
    expect(navigate).not.toHaveBeenCalled();
  });

  it("adds one Business Name registration to an empty cart and navigates to the cart", () => {
    render();
    register();
    expect(items()).toEqual([{ serviceCode: "BN", quantity: 1 }]);
    expect(navigate).toHaveBeenCalledWith("/cart");
    expect(JSON.parse(localStorage.getItem(storageKey)!)).toEqual(items());
  });

  it("preserves unrelated items and their quantities when adding the registration", () => {
    const existing = [{ serviceCode: "TIN", quantity: 2 }, { serviceCode: "TM", quantity: 1 }];
    render(existing);
    register();
    expect(items()).toEqual([...existing, { serviceCode: "BN", quantity: 1 }]);
  });

  it.each(["BN", "LTD", "NGO-S", "NGO-X", "COOP"])("preserves an existing %s registration and its quantity", (serviceCode) => {
    const existing = [{ serviceCode: "TIN", quantity: 2 }, { serviceCode, quantity: 3 }];
    render(existing);
    register();
    expect(items()).toEqual(existing);
    expect(navigate).toHaveBeenCalledWith("/cart");
    expect(JSON.parse(localStorage.getItem(storageKey)!)).toEqual(existing);
  });

  it("does not duplicate registration when multiple clicks occur before a render", () => {
    render();
    const button = container.querySelector("button")!;
    act(() => {
      button.click();
      button.click();
      button.click();
    });
    expect(items()).toEqual([{ serviceCode: "BN", quantity: 1 }]);
    expect(JSON.parse(localStorage.getItem(storageKey)!)).toEqual(items());
  });
});
