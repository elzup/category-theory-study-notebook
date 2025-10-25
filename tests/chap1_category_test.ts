/**
 * Category Laws: Property-Based Tests
 * 圏の法則をテストする
 */

import { describe, it } from "jsr:@std/testing/bdd";
import { assertEquals } from "jsr:@std/assert";
import { compose, id, double, increment, triple } from "../typescript/category.ts";

/**
 * ランダムな整数を生成
 */
const randomInt = (): number => Math.floor(Math.random() * 1000) - 500;

/**
 * ランダムな関数を生成
 */
const randomFn = (): ((x: number) => number) => {
  const a = Math.floor(Math.random() * 10);
  const b = Math.floor(Math.random() * 10);
  return (x: number) => a * x + b;
};

describe("Category Laws", () => {
  describe("Identity Law (Left)", () => {
    it("f ∘ id = f", () => {
      const f = double;
      for (let i = 0; i < 100; i++) {
        const x = randomInt();
        assertEquals(compose(f, id)(x), f(x));
      }
    });
  });

  describe("Identity Law (Right)", () => {
    it("id ∘ f = f", () => {
      const f = double;
      for (let i = 0; i < 100; i++) {
        const x = randomInt();
        assertEquals(compose(id, f)(x), f(x));
      }
    });
  });

  describe("Associativity Law", () => {
    it("(h ∘ g) ∘ f = h ∘ (g ∘ f)", () => {
      const f = double;
      const g = increment;
      const h = triple;

      for (let i = 0; i < 100; i++) {
        const x = randomInt();
        const left = compose(compose(h, g), f)(x);
        const right = compose(h, compose(g, f))(x);
        assertEquals(left, right);
      }
    });

    it("works with random functions", () => {
      for (let i = 0; i < 50; i++) {
        const f = randomFn();
        const g = randomFn();
        const h = randomFn();
        const x = randomInt();

        const left = compose(compose(h, g), f)(x);
        const right = compose(h, compose(g, f))(x);
        assertEquals(left, right);
      }
    });
  });

  describe("Identity Morphism", () => {
    it("id x = x", () => {
      for (let i = 0; i < 100; i++) {
        const x = randomInt();
        assertEquals(id(x), x);
      }
    });
  });

  describe("Concrete Examples", () => {
    it("double then increment", () => {
      const composed = compose(increment, double);
      assertEquals(composed(3), 7); // (3 * 2) + 1
      assertEquals(composed(5), 11); // (5 * 2) + 1
    });

    it("complex composition", () => {
      const composed = compose(triple, compose(increment, double));
      assertEquals(composed(2), 15); // ((2 * 2) + 1) * 3
    });
  });
});

// Deno でテスト実行する場合:
// deno test tests/category_test.ts
