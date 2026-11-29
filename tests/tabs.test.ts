import { readFileSync } from "node:fs";
import { afterEach, expect, test } from "vitest";

const tabStyles = readFileSync("src/cdn/elements/tab.css", "utf8");
const scrollStyles = readFileSync("src/cdn/helpers/scroll.css", "utf8");
const container = document.createElement("div");

afterEach(() => {
  container.remove();
});

test("scrollable tabs hide the scrollbar and keep overflow enabled", () => {
  container.innerHTML = `
    <style>${scrollStyles}${tabStyles}</style>
    <div class="tabs scroll left-align"></div>
    <div class="tabs"></div>
    <div class="scroll"></div>
  `;
  document.body.appendChild(container);

  const scrollableTabs = getComputedStyle(container.querySelector(".tabs.scroll")!);
  const plainTabs = getComputedStyle(container.querySelector(".tabs:not(.scroll)")!);
  const scroller = getComputedStyle(container.querySelector(".scroll:not(.tabs)")!);

  expect(scrollableTabs.scrollbarWidth).toBe("none");
  expect(scrollableTabs.overflow).toBe("auto");
  expect(plainTabs.scrollbarWidth).toBe("auto");
  expect(scroller.scrollbarWidth).toBe("auto");
  expect(scroller.overflow).toBe("auto");
});
