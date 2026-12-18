import { test } from "node:test";
import assert from "node:assert/strict";
import { COURSES, STATES, LICENSE_TYPES } from "../data.js";

test("every course has required fields", () => {
    for (const course of COURSES) {
      assert.ok(course.id, `missing id: ${JSON.stringify(course)}`);
      assert.ok(course.title, `missing title: ${course.id}`);
      assert.ok(course.provider, `missing provider: ${course.id}`);
      assert.ok(course.state, `missing state: ${course.id}`);
      assert.ok(course.stateFull, `missing stateFull: ${course.id}`);
      assert.ok(Array.isArray(course.licenseTypes) && course.licenseTypes.length > 0, `missing licenseTypes: ${course.id}`);
      assert.ok(typeof course.hours === "number" && course.hours >= 0, `bad hours: ${course.id}`);
      assert.strictEqual(course.cost, "Free", `cost not Free: ${course.id}`);
      assert.ok(course.link, `missing link: ${course.id}`);
      assert.ok(course.category, `missing category: ${course.id}`);
    }
  });

  test("every course is free", () => {
    for (const course of COURSES) {
      assert.strictEqual(course.cost, "Free");
    }
  });

  test("every link is http or https", () => {
    for (const course of COURSES) {
      assert.match(course.link, /^https?:\/\//, `bad link: ${course.link}`);
    }
  });

  test("every license type is a known value", () => {
    for (const course of COURSES) {
      for (const type of course.licenseTypes) {
        assert.ok(LICENSE_TYPES.includes(type), `unknown license type: ${type}`);
      }
    }
  });

  test("course count is meaningful", () => {
    assert.ok(COURSES.length >= 10, `too few courses: ${COURSES.length}`);
  });

  test("STATES list is non-empty and matches course states", () => {
    assert.ok(STATES.length > 0);
    const stateSet = new Set(COURSES.map((c) => c.state));
    for (const { abbr } of STATES) {
      assert.ok(stateSet.has(abbr), `state in list but not in courses: ${abbr}`);
    }
  });
