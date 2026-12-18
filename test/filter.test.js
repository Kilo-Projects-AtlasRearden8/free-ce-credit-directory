import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES } from "../data.js";
import { filterCourses } from "../app.js";

test("no filters returns all courses", () => {
  const result = filterCourses(COURSES, {});
  assert.strictEqual(result.length, COURSES.length);
});

test("filter by state returns only that state", () => {
  const result = filterCourses(COURSES, { state: "FL" });
  assert.ok(result.length > 0);
  for (const course of result) {
    assert.strictEqual(course.state, "FL");
  }
});

test("filter by state returns none for unknown state", () => {
  const result = filterCourses(COURSES, { state: "XX" });
  assert.strictEqual(result.length, 0);
});

test("filter by license type includes only courses with that type", () => {
  const result = filterCourses(COURSES, { license: "CNA" });
  assert.ok(result.length > 0);
  for (const course of result) {
    assert.ok(course.licenseTypes.includes("CNA"));
  }
});

test("combined state + license filter", () => {
  const result = filterCourses(COURSES, { state: "FL", license: "CNA" });
  for (const course of result) {
    assert.strictEqual(course.state, "FL");
    assert.ok(course.licenseTypes.includes("CNA"));
  }
});

test("search query matches title", () => {
  const result = filterCourses(COURSES, { query: "HIV/AIDS" });
  assert.ok(result.length > 0);
  for (const course of result) {
    const haystack = [course.title, course.provider, course.category, course.stateFull].join(" ").toLowerCase();
    assert.ok(haystack.includes("hiv/aids"));
  }
});

test("search query is case-insensitive", () => {
  const lower = filterCourses(COURSES, { query: "infection" });
  const upper = filterCourses(COURSES, { query: "INFECTION" });
  assert.strictEqual(lower.length, upper.length);
});

test("search query with no matches returns none", () => {
  const result = filterCourses(COURSES, { query: "zzznomatch" });
  assert.strictEqual(result.length, 0);
});

test("filtering never mutates the original list", () => {
  const before = COURSES.length;
  filterCourses(COURSES, { state: "FL" });
  assert.strictEqual(COURSES.length, before);
});

test("filter by cost Free returns only free courses", () => {
  const result = filterCourses(COURSES, { cost: "Free" });
  assert.strictEqual(result.length, COURSES.length);
  for (const course of result) {
    assert.strictEqual(course.cost, "Free");
  }
});

test("combined state + cost filter", () => {
  const result = filterCourses(COURSES, { state: "IN", cost: "Free" });
  for (const course of result) {
    assert.strictEqual(course.state, "IN");
    assert.strictEqual(course.cost, "Free");
  }
});
