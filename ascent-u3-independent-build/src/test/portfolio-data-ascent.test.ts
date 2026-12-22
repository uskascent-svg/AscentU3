import { describe, expect, it } from "vitest";
import { projects, profile, runTerminalCommand, terminalCommands } from "@/lib/portfolio-data";

describe("ASCENT U3 portfolio data", () => {
  it("features exactly three evidence-labelled security projects", () => {
    expect(projects.map(project => project.id)).toEqual(["ascent-safety", "soc-io", "stegosafety"]);
    expect(projects[1]?.status).toMatch(/experimental/i);
    expect(projects[1]?.status).toMatch(/not a production SIEM/i);
    expect(projects[2]?.links).toEqual([]);
    expect(projects[2]?.status).toMatch(/repository not linked/i);
  });
  it("uses verified profile URLs", () => {
    expect(profile.github).toBe("https://github.com/uskascent-svg");
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/");
    expect(profile.email).toBe("uskascent@gmail.com");
  });
  it("supports advertised safe terminal commands", () => {
    for (const command of terminalCommands) {
      if (command === "clear") expect(runTerminalCommand(command).action).toBe("clear");
      else expect(runTerminalCommand(command).lines.length).toBeGreaterThan(0);
    }
    expect(runTerminalCommand("projects").lines).toHaveLength(3);
    expect(runTerminalCommand("linkedin").lines[0]).toBe(profile.linkedin);
    expect(runTerminalCommand("rm -rf /").lines[0]).toMatch(/Unknown command/);
  });
});
