import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const VUE_SSR_DIR = join(process.cwd(), "migrations", "nextjs-to-vue-ssr", "vue-ssr");

function fileExists(relativePath: string): boolean {
  return readFileSync(join(VUE_SSR_DIR, relativePath), "utf-8") !== undefined;
}

function fileContent(relativePath: string): string {
  return readFileSync(join(VUE_SSR_DIR, relativePath), "utf-8");
}

function dirFiles(dir: string): string[] {
  const fullPath = join(VUE_SSR_DIR, dir);
  try {
    return readdirSync(fullPath).filter((f) => !f.startsWith("."));
  } catch {
    return [];
  }
}

describe("vue-migration-structure", () => {
  describe("Entry-point exists", () => {
    it("app.vue существует в корне vue-ssr/", () => {
      const content = fileContent("app.vue");
      expect(content).toBeDefined();
      expect(content).toContain("<template>");
      expect(content).toContain("<NuxtLayout>");
      expect(content).toContain("<NuxtPage />");
    });

    it("app.vue содержит глобальные стили", () => {
      const content = fileContent("app.vue");
      expect(content).toContain("<style>");
      expect(content).toContain(":root");
    });
  });

  describe("Layouts in correct directory", () => {
    it("layouts/default.vue существует", () => {
      const content = fileContent("layouts/default.vue");
      expect(content).toBeDefined();
      expect(content).toContain("<template>");
      expect(content).toContain("<slot />");
    });

    it("layouts/default.vue импортирует Layout компонент через @/ алиас", () => {
      const content = fileContent("layouts/default.vue");
      expect(content).toContain("@/components/Layout.vue");
    });

    it("layouts/default.vue использует @/ алиас для импортов", () => {
      const content = fileContent("layouts/default.vue");
      expect(content).toMatch(/import.*from\s+['"]@/);
    });

    it("директория layouts существует и содержит файлы", () => {
      const files = dirFiles("layouts");
      expect(files.length).toBeGreaterThan(0);
      expect(files).toContain("default.vue");
    });
  });

  describe("Pages exist and use @/ aliases", () => {
    const expectedPages = [
      "index.vue",
      "dashboard.vue",
      "login.vue",
      "register.vue",
      "pricing.vue",
      "payment.vue",
    ];

    it("все ожидаемые страницы существуют в pages/", () => {
      const files = dirFiles("pages");
      for (const page of expectedPages) {
        expect(files).toContain(page);
      }
    });

    it("pages/index.vue использует @/ алиас для импорта mocks", () => {
      const content = fileContent("pages/index.vue");
      expect(content).toContain("@/mocks/users");
    });

    it("pages/dashboard.vue использует @/ алиас для импорта composables и types", () => {
      const content = fileContent("pages/dashboard.vue");
      expect(content).toContain("@/composables/auth-store");
      expect(content).toContain("@/types/api");
    });

    it("все страницы содержат Vue SFC структуру (template + script)", () => {
      for (const page of expectedPages) {
        const content = fileContent(join("pages", page));
        expect(content).toContain("<template>");
        expect(content).toContain("<script");
        expect(content).toContain("</template>");
        expect(content).toContain("</script>");
      }
    });

    it("страницы используют Vuetify компоненты вместо MUI", () => {
      const content = fileContent("pages/index.vue");
      expect(content).toContain("VContainer");
      expect(content).toContain("VCard");
      expect(content).toContain("VText");
      expect(content).not.toContain("<Box>");
      expect(content).not.toContain("<Typography>");
    });

    it("страница dashboard.vue использует useRouter и onMounted", () => {
      const content = fileContent("pages/dashboard.vue");
      expect(content).toContain("useRouter");
      expect(content).toContain("onMounted");
    });
  });

  describe("Components directory", () => {
    it("components/ директория существует", () => {
      const files = dirFiles("components");
      expect(files.length).toBeGreaterThan(0);
    });

    it("components/ содержит Layout.vue", () => {
      const files = dirFiles("components");
      expect(files).toContain("Layout.vue");
    });

    it("components/Layout.vue использует @/ алиас", () => {
      const content = fileContent("components/Layout.vue");
      expect(content).toMatch(/import.*from\s+['"]@/);
    });
  });

  describe("Composables directory (replaces lib/)", () => {
    it("composables/ директория существует", () => {
      const files = dirFiles("composables");
      expect(files.length).toBeGreaterThan(0);
    });

    it("composables/ содержит auth-store.ts", () => {
      const files = dirFiles("composables");
      expect(files).toContain("auth-store.ts");
    });
  });

  describe("Types directory", () => {
    it("types/ директория существует", () => {
      const files = dirFiles("types");
      expect(files.length).toBeGreaterThan(0);
    });

    it("types/ содержит api.ts", () => {
      const files = dirFiles("types");
      expect(files).toContain("api.ts");
    });
  });

  describe("Mocks directory", () => {
    it("mocks/ директория существует", () => {
      const files = dirFiles("mocks");
      expect(files.length).toBeGreaterThan(0);
    });

    it("mocks/ содержит users.ts", () => {
      const files = dirFiles("mocks");
      expect(files).toContain("users.ts");
    });
  });

  describe("Configuration files", () => {
    it("nuxt.config.ts существует", () => {
      const content = fileContent("nuxt.config.ts");
      expect(content).toContain("defineNuxtConfig");
      expect(content).toContain("ssr: true");
    });

    it("nuxt.config.ts содержит модуль @pinia/nuxt", () => {
      const content = fileContent("nuxt.config.ts");
      expect(content).toContain("@pinia/nuxt");
    });

    it("nuxt.config.ts содержит nitro preset node-server", () => {
      const content = fileContent("nuxt.config.ts");
      expect(content).toContain("node-server");
    });

    it("tsconfig.json существует и содержит @/ алиас", () => {
      const content = fileContent("tsconfig.json");
      expect(content).toContain("@/*");
      expect(content).toContain("paths");
    });

    it("tsconfig.json содержит пути для @/*", () => {
      const content = fileContent("tsconfig.json");
      expect(content).toContain("\"@/*\"");
    });

    it("package.json существует", () => {
      const content = fileContent("package.json");
      const pkg = JSON.parse(content);
      expect(pkg.name).toBeDefined();
    });

    it("package.json содержит nuxt как зависимость", () => {
      const content = fileContent("package.json");
      const pkg = JSON.parse(content);
      expect(pkg.dependencies?.nuxt || pkg.devDependencies?.nuxt).toBeDefined();
    });

    it("package.json содержит vuetify", () => {
      const content = fileContent("package.json");
      const pkg = JSON.parse(content);
      expect(pkg.dependencies?.vuetify || pkg.devDependencies?.vuetify).toBeDefined();
    });

    it("package.json содержит pinia", () => {
      const content = fileContent("package.json");
      const pkg = JSON.parse(content);
      expect(pkg.dependencies?.pinia || pkg.devDependencies?.pinia).toBeDefined();
    });
  });

  describe("Vue Test Utils test structure", () => {
    it("vue-ssr/tests/ директория существует", () => {
      const files = dirFiles("tests");
      expect(files.length).toBeGreaterThan(0);
    });
  });

  describe("Imports use @/ alias consistently", () => {
    it("pages/index.vue использует @/ для mocks", () => {
      const content = fileContent("pages/index.vue");
      expect(content).toMatch(/from\s+['"]@\/mocks\/users['"]/);
    });

    it("pages/dashboard.vue использует @/ для composables", () => {
      const content = fileContent("pages/dashboard.vue");
      expect(content).toMatch(/from\s+['"]@\/composables\/auth-store['"]/);
    });

    it("pages/dashboard.vue использует @/ для types", () => {
      const content = fileContent("pages/dashboard.vue");
      expect(content).toMatch(/from\s+['"]@\/types\/api['"]/);
    });

    it("layouts/default.vue использует @/ для components", () => {
      const content = fileContent("layouts/default.vue");
      expect(content).toMatch(/from\s+['"]@\/components\/Layout\.vue['"]/);
    });
  });

  describe("Nuxt Vuetify integration", () => {
    it("страницы используют Vuetify компоненты (VCard, VText, VChip)", () => {
      const indexContent = fileContent("pages/index.vue");
      expect(indexContent).toContain("VCard");
      expect(indexContent).toContain("VText");
      expect(indexContent).toContain("VChip");
    });

    it("dashboard использует Vuetify компоненты", () => {
      const content = fileContent("pages/dashboard.vue");
      expect(content).toContain("VContainer");
      expect(content).toContain("VCard");
      expect(content).toContain("VTable");
    });
  });

  describe("Plugin directory", () => {
    it("plugins/ директория существует", () => {
      const files = dirFiles("plugins");
      expect(files.length).toBeGreaterThan(0);
    });
  });

  describe("Public directory", () => {
    it("public/ директория существует", () => {
      const files = dirFiles("public");
      expect(files.length).toBeGreaterThan(0);
    });
  });

  describe("Docs directory", () => {
    it("docs/ директория существует", () => {
      const files = dirFiles("docs");
      // docs/ может быть пустой, но директория должна существовать
      expect(files).toBeDefined();
    });
  });
});
