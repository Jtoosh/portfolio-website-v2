import { expect, test } from "./website-test";
import { openFilter } from "./filter-controls";

test("selecting a Skill tag filters matching Featured and Additional projects on the same page", async ({
  page,
}) => {
  await page.goto("/");
  await openFilter(page, "Skills");
  const skills = page.getByRole("region", { name: "Skills", exact: true });
  await expect(
    page.getByText("Projects must match every selected skill and language.", {
      exact: true,
    }),
  ).toBeVisible();
  const databases = skills.getByRole("button", {
    name: "Databases",
    exact: true,
  });
  await expect(databases).toHaveAttribute("aria-pressed", "false");
  await databases.click();
  await expect(databases).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText([
    "OpenFit",
    "Tweeter",
    "Network Chess",
    "Study Platform",
    "Conference RAG",
    "Baseball MCP",
  ]);
  const chess = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: "Network Chess" }) });
  await expect(chess).toContainText(
    "A networked Java chess application developed through coursework, with SQL persistence and WebSocket game updates. My notes trace lessons from testing, serialization, shared state, and debugging multiplayer behavior.",
  );
  await expect(chess.getByText("Education", { exact: true })).toBeVisible();
  await expect(chess.getByRole("link")).toHaveAttribute(
    "href",
    "https://github.com/Jtoosh/byu-cs240",
  );
  await expect(page).toHaveURL("/");
});

test("projects match every selected Skill tag without duplicates and selections can be individually removed", async ({
  page,
}) => {
  await page.goto("/");
  await openFilter(page, "Skills");
  const skills = page.getByRole("region", { name: "Skills", exact: true });
  const databases = skills.getByRole("button", {
    name: "Databases",
    exact: true,
  });
  const web = skills.getByRole("button", {
    name: "Web development",
    exact: true,
  });
  const backend = skills.getByRole("button", {
    name: "Backend",
    exact: true,
  });
  await web.click();
  await backend.click();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText(["Study Platform", "Conference RAG", "Baseball MCP"]);
  const study = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "Study Platform", exact: true }),
  });
  await expect(study).toContainText(
    "A course-built study platform that followed a progression from HTML to React, an Express backend, MongoDB, and WebSockets.",
  );
  await expect(study.getByRole("link")).toHaveAttribute(
    "href",
    "https://github.com/Jtoosh/byu-cs260",
  );
  await expect(study.getByText("Education", { exact: true })).toBeVisible();
  await databases.click();
  await expect(databases).toHaveAttribute("aria-pressed", "true");
  await expect(web).toHaveAttribute("aria-pressed", "true");
  await expect(backend).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText(["Study Platform", "Conference RAG", "Baseball MCP"]);
  await expect(page.getByRole("status")).toHaveText("3 projects");
  await web.click();
  await expect(web).toHaveAttribute("aria-pressed", "false");
  await expect(databases).toHaveAttribute("aria-pressed", "true");
  await expect(backend).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText([
    "Tweeter",
    "Network Chess",
    "Study Platform",
    "Conference RAG",
    "Baseball MCP",
  ]);
  await databases.click();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText([
    "Tweeter",
    "Network Chess",
    "Study Platform",
    "Conference RAG",
    "Baseball MCP",
  ]);
  await backend.click();
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText([
    "OpenFit",
    "Note of the Day",
    "Tweeter",
    "Network Chess",
    "Study Platform",
    "JWT Pizza",
    "Conference RAG",
    "Baseball MCP",
    "Agent Skills",
  ]);
  await expect(
    page.getByRole("heading", { name: "Projects", exact: true }),
  ).toBeVisible();
});

test("skills with no shared projects show zero results and recover when a requirement is removed", async ({
  page,
}) => {
  await page.goto("/");
  await openFilter(page, "Skills");
  const skills = page.getByRole("region", { name: "Skills", exact: true });
  const cloud = skills.getByRole("button", {
    name: "Cloud & DevOps",
    exact: true,
  });
  const web = skills.getByRole("button", {
    name: "Web development",
    exact: true,
  });
  const clear = skills.getByRole("button", {
    name: "Clear skills",
    exact: true,
  });
  await cloud.click();
  await web.click();
  const list = page.getByRole("region", { name: "Project list", exact: true });
  const noMatches = page.getByText(
    "No projects match this combination of skills and languages.",
    { exact: true },
  );
  await expect(list.getByRole("article")).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("0 projects");
  await expect(noMatches).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Matching projects", exact: true }),
  ).toBeVisible();
  await expect(cloud).toHaveAttribute("aria-pressed", "true");
  await expect(web).toHaveAttribute("aria-pressed", "true");
  await expect(clear).toBeEnabled();
  await web.click();
  await expect(noMatches).toHaveCount(0);
  await expect(cloud).toHaveAttribute("aria-pressed", "true");
  await expect(web).toHaveAttribute("aria-pressed", "false");
  await expect(list.getByRole("heading", { level: 3 })).toHaveText([
    "Tweeter",
    "JWT Pizza",
  ]);
  const pizza = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: "JWT Pizza", exact: true }),
  });
  await expect(pizza).toContainText(
    "A course application used to practice deployment and operations, including automated delivery through AWS, Docker, and monitoring. I also explored cron-based traffic generation to support the monitoring exercises.",
  );
  await expect(pizza.getByRole("link")).toHaveAttribute(
    "href",
    "https://github.com/Jtoosh/jwt-pizza",
  );
  await expect(pizza.getByText("Education", { exact: true })).toBeVisible();
  await expect(
    page
      .getByRole("article")
      .filter({
        has: page.getByRole("heading", { name: "Tweeter", exact: true }),
      })
      .getByText("Education", { exact: true }),
  ).toBeVisible();
  const backend = skills.getByRole("button", { name: "Backend", exact: true });
  await backend.click();
  await expect(list.getByRole("heading", { level: 3 })).toHaveText(["Tweeter"]);
  await expect(page.getByRole("status")).toHaveText("1 project");
  await web.click();
  await expect(list.getByRole("article")).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("0 projects");
  await expect(noMatches).toBeVisible();
  await clear.click();
  await expect(noMatches).toHaveCount(0);
  await expect(list.getByRole("heading", { level: 3 })).toHaveText([
    "OpenFit",
    "Note of the Day",
    "Tweeter",
    "Network Chess",
    "Study Platform",
    "JWT Pizza",
    "Conference RAG",
    "Baseball MCP",
    "Agent Skills",
  ]);
  await expect(page.getByRole("status")).toHaveText("9 projects");
  await expect(cloud).toHaveAttribute("aria-pressed", "false");
  await expect(web).toHaveAttribute("aria-pressed", "false");
  await expect(backend).toHaveAttribute("aria-pressed", "false");
  await expect(clear).toBeDisabled();
});

test("keyboard visitors can toggle Skill tags and clear selections without reloading or hydration errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Filter by skills", exact: true })
    .focus();
  await page.keyboard.press("ArrowDown");
  const navigations: string[] = [];
  page.on("framenavigated", (frame) => {
    if (frame === page.mainFrame()) navigations.push(frame.url());
  });
  const skills = page.getByRole("region", { name: "Skills", exact: true });
  const web = skills.getByRole("button", {
    name: "Web development",
    exact: true,
  });
  const clear = skills.getByRole("button", {
    name: "Clear skills",
    exact: true,
  });
  await expect(clear).toBeDisabled();
  await web.focus();
  expect(
    await web.evaluate((element) => getComputedStyle(element).outlineStyle),
  ).not.toBe("none");
  const unselectedBackground = await web.evaluate(
    (element) => getComputedStyle(element).backgroundColor,
  );
  await page.keyboard.press("Space");
  await expect(web).toHaveAttribute("aria-pressed", "true");
  await expect
    .poll(() =>
      web.evaluate((element) => getComputedStyle(element).backgroundColor),
    )
    .not.toBe(unselectedBackground);
  await page.keyboard.press("Tab");
  const backend = skills.getByRole("button", {
    name: "Backend",
    exact: true,
  });
  await expect(backend).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(backend).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText(["Study Platform", "Conference RAG", "Baseball MCP"]);
  await clear.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("article").getByRole("heading", { level: 3 }),
  ).toHaveText([
    "OpenFit",
    "Note of the Day",
    "Tweeter",
    "Network Chess",
    "Study Platform",
    "JWT Pizza",
    "Conference RAG",
    "Baseball MCP",
    "Agent Skills",
  ]);
  await expect(web).toHaveAttribute("aria-pressed", "false");
  await expect(backend).toHaveAttribute("aria-pressed", "false");
  await expect(clear).toBeDisabled();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(navigations).toEqual([]);
  expect(errors).toEqual([]);
});
