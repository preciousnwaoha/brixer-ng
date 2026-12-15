import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WebsiteStack } from "@/components/home/website-stack";
import type { WebsiteProject } from "@/config/growth";

vi.mock("next/image", () => ({
  default: ({ src, alt }: { src: string; alt: string }) => createElement("img", { src, alt }),
}));

const projects: WebsiteProject[] = [
  { name: "First website", src: "/first.png", href: "https://first.example", alt: "First website preview" },
  { name: "Second website", src: "/second.png", href: "https://second.example", alt: "Second website preview" },
  { name: "Newly added website", src: "/third.png", href: "https://third.example", alt: "Third website preview" },
];

let root: Root;
let container: HTMLDivElement;
let reducedMotion = false;
let motionChanged: () => void;
let intersect: (visible: boolean) => void;

function render(items = projects) {
  act(() => root.render(createElement(WebsiteStack, { projects: items })));
}

function advance(milliseconds: number) {
  act(() => vi.advanceTimersByTime(milliseconds));
}

function caption() {
  return container.querySelector("figcaption a") as HTMLAnchorElement;
}

function expectActive(index: number) {
  expect(caption().textContent).toContain(projects[index].name);
  expect(caption().getAttribute("href")).toBe(projects[index].href);
  const image = container.querySelector('div[aria-hidden="false"] img');
  expect(image?.getAttribute("src")).toBe(projects[index].src);
  expect(image?.getAttribute("alt")).toBe(projects[index].alt);
}

beforeEach(() => {
  vi.useFakeTimers();
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  reducedMotion = false;
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  vi.stubGlobal("matchMedia", vi.fn(() => ({
    get matches() { return reducedMotion; },
    addEventListener: (_event: string, callback: () => void) => { motionChanged = callback; },
    removeEventListener: vi.fn(),
  })));
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      intersect = (visible) => callback([{ isIntersecting: visible }]);
    }
    observe() { intersect(true); }
    disconnect() {}
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("automatic website stack", () => {
  it("cycles all configured projects every three seconds with matching image and caption links", () => {
    render();
    expectActive(0);
    expect(caption().target).toBe("_blank");
    expect(caption().rel).toBe("noopener noreferrer");
    expect(container.querySelectorAll("button")).toHaveLength(0);
    advance(2999);
    expectActive(0);
    advance(1);
    expectActive(1);
    advance(3000);
    expectActive(2);
    advance(3000);
    expectActive(0);
  });

  it("keeps the destination stable while hovered or keyboard focused, then starts a fresh interval", () => {
    render();
    const figure = container.querySelector("figure")!;
    advance(2000);
    act(() => figure.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })));
    advance(6000);
    expectActive(0);
    act(() => figure.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, relatedTarget: document.body })));
    advance(2999);
    expectActive(0);
    advance(1);
    expectActive(1);

    act(() => caption().focus());
    advance(9000);
    expectActive(1);
    act(() => caption().blur());
    advance(3000);
    expectActive(2);
  });

  it("pauses offscreen and in hidden tabs without catching up on return", () => {
    render();
    act(() => intersect(false));
    advance(9000);
    expectActive(0);
    act(() => intersect(true));
    advance(3000);
    expectActive(1);

    vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    advance(9000);
    expectActive(1);
    vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    advance(2999);
    expectActive(1);
    advance(1);
    expectActive(2);
  });

  it("honours reduced motion both on load and when the preference changes", () => {
    reducedMotion = true;
    render();
    advance(9000);
    expectActive(0);
    reducedMotion = false;
    act(() => motionChanged());
    advance(3000);
    expectActive(1);
    reducedMotion = true;
    act(() => motionChanged());
    advance(9000);
    expectActive(0);
  });

  it("handles empty and single-project lists and includes projects added later", () => {
    render([]);
    expect(container.querySelector("figure")).toBeNull();
    render(projects.slice(0, 1));
    advance(9000);
    expectActive(0);
    expect(vi.getTimerCount()).toBe(0);
    render(projects);
    advance(6000);
    expectActive(2);
    render(projects.slice(0, 1));
    expectActive(0);
  });
});
