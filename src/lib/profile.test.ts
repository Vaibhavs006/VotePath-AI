import { describe, it, expect } from "vitest";
import { parseGoals, parseUserRole, toJourneyQuery } from "./profile";

describe("profile logic", () => {
  describe("parseUserRole", () => {
    it("should parse valid roles", () => {
      expect(parseUserRole("first-time-voter")).toBe("first-time-voter");
      expect(parseUserRole("  CANDIDATE  ")).toBe("candidate");
    });

    it("should return null for invalid roles", () => {
      expect(parseUserRole("hacker")).toBe(null);
      expect(parseUserRole(undefined)).toBe(null);
    });
  });

  describe("parseGoals", () => {
    it("should parse valid goals", () => {
      const goals = parseGoals("register,help-someone,invalid");
      expect(goals).toEqual(["register", "help-someone"]);
    });

    it("should return empty array for invalid input", () => {
      expect(parseGoals("")).toEqual([]);
      expect(parseGoals(undefined)).toEqual([]);
    });
  });

  describe("toJourneyQuery", () => {
    it("should generate correct query string", () => {
      const query = toJourneyQuery({
        role: "student",
        goals: ["register", "feel-confident"],
      });
      expect(query).toContain("role=student");
      expect(query).toContain("goals=register%2Cfeel-confident");
    });
  });
});
