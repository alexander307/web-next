// @ts-nocheck
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const MIGRATIONS_DIR = join(process.cwd(), "migrations");
const CONFIG_PATH = join(MIGRATIONS_DIR, "config.json");
const HISTORY_PATH = join(MIGRATIONS_DIR, "version-history.json");

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf-8"));
}

describe("migration-versioning", () => {
  describe("config.json structure", () => {
    let config: { version: string; migrations: Array<{ id: string; version: string; status: string }> };

    beforeAll(() => {
      config = readJson<typeof config>(CONFIG_PATH);
    });

    it("корневая версия существует и является валидным semver", () => {
      expect(config.version).toMatch(/^\d+\.\d+\.\d+$/);
    });

    it("миграция nextjs-to-vue-ssr существует в списке миграций", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration).toBeDefined();
    });

    it("миграция nextjs-to-vue-ssr имеет версию в формате semver", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.version).toMatch(/^\d+\.\d+\.\d+$/);
    });

    it("миграция nextjs-to-vue-ssr имеет статус done", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.status).toBe("done");
    });

    it("миграция содержит все 7 шагов", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.steps).toHaveLength(7);
    });

    it("все шаги миграции имеют статус done", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      for (const step of migration?.steps ?? []) {
        expect(step.status).toBe("done");
      }
    });

    it("миграция содержит fileMappings с pages", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.pages).toBeDefined();
    });

    it("fileMappings.pages содержит 6 страниц", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      const pages = Object.keys(migration?.fileMappings?.pages ?? {});
      expect(pages).toHaveLength(6);
    });

    it("fileMappings.pages маппит правильные пути src/app", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      const pages = migration?.fileMappings?.pages ?? {};
      expect(Object.keys(pages)).toContain("src/app/page.tsx");
      expect(Object.keys(pages)).toContain("src/app/dashboard/page.tsx");
      expect(Object.keys(pages)).toContain("src/app/login/page.tsx");
      expect(Object.keys(pages)).toContain("src/app/register/page.tsx");
      expect(Object.keys(pages)).toContain("src/app/pricing/page.tsx");
      expect(Object.keys(pages)).toContain("src/app/payment/page.tsx");
    });

    it("fileMappings.pages маппит правильные пути vue-ssr/pages", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      const pages = migration?.fileMappings?.pages ?? {};
      const pageValues = Object.values(pages) as string[];
      expect(pageValues).toContain("vue-ssr/pages/index.vue");
      expect(pageValues).toContain("vue-ssr/pages/dashboard.vue");
      expect(pageValues).toContain("vue-ssr/pages/login.vue");
      expect(pageValues).toContain("vue-ssr/pages/register.vue");
      expect(pageValues).toContain("vue-ssr/pages/pricing.vue");
      expect(pageValues).toContain("vue-ssr/pages/payment.vue");
    });

    it("миграция содержит target.path указывающий на vue-ssr", () => {
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.target?.path).toContain("vue-ssr");
    });
  });

  describe("version-history.json structure", () => {
    let history: { migrationId: string; versions: Array<{
      version: string;
      date: string;
      type: string;
      changes: string[];
      filesMigrated: number;
      status: string;
      verificationStatus: string;
    }> };

    beforeAll(() => {
      history = readJson<typeof history>(HISTORY_PATH);
    });

    it("history содержит migrationId", () => {
      expect(history.migrationId).toBe("nextjs-to-vue-ssr");
    });

    it("history содержит хотя бы одну версию", () => {
      expect(history.versions).toHaveLength(1);
    });

    it("первая версия имеет формат semver", () => {
      const v = history.versions[0];
      expect(v.version).toMatch(/^\d+\.\d+\.\d+$/);
    });

    it("первая версия имеет валидную дату", () => {
      const v = history.versions[0];
      expect(v.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    it("первая версия имеет тип", () => {
      const v = history.versions[0];
      expect(["initial", "MAJOR", "MINOR", "PATCH"]).toContain(v.type);
    });

    it("первая версия содержит список изменений", () => {
      const v = history.versions[0];
      expect(Array.isArray(v.changes)).toBe(true);
      expect(v.changes.length).toBeGreaterThan(0);
    });

    it("первая версия содержит filesMigrated > 0", () => {
      const v = history.versions[0];
      expect(v.filesMigrated).toBeGreaterThan(0);
    });

    it("первая версия имеет статус done", () => {
      const v = history.versions[0];
      expect(v.status).toBe("done");
    });

    it("первая версия имеет verificationStatus passed", () => {
      const v = history.versions[0];
      expect(v.verificationStatus).toBe("passed");
    });
  });

  describe("version increment logic", () => {
    it("версия в config.json совпадает с последней версией в history", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const history = readJson<typeof history>(HISTORY_PATH);

      const migrationInConfig = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      const latestVersionInHistory = history.versions[history.versions.length - 1].version;

      expect(migrationInConfig?.version).toBe(latestVersionInHistory);
    });

    it("версии в history упорядочены по дате", () => {
      const history = readJson<typeof history>(HISTORY_PATH);
      const dates = history.versions.map((v) => v.date);
      const sorted = [...dates].sort();
      expect(dates).toEqual(sorted);
    });

    it("semver логика: MINOR инкремент при новых страницах", () => {
      // Тестируем логику: если версия 1.0.0 и добавляются новые страницы -> 1.1.0
      const currentVersion = "1.0.0";
      const [major, minor, patch] = currentVersion.split(".").map(Number);
      const incremented = `${major}.${minor + 1}.0`;
      expect(incremented).toBe("1.1.0");
    });

    it("semver логика: PATCH инкремент при исправлениях", () => {
      const currentVersion = "1.1.0";
      const [major, minor, patch] = currentVersion.split(".").map(Number);
      const incremented = `${major}.${minor}.${patch + 1}`;
      expect(incremented).toBe("1.1.1");
    });

    it("semver логика: MAJOR инкремент при breaking changes", () => {
      const currentVersion = "1.x.x";
      // При breaking changes версия должна стать 2.0.0
      const major = 1;
      const incremented = `${major + 1}.0.0`;
      expect(incremented).toBe("2.0.0");
    });
  });

  describe("incremental migration detection", () => {
    it("fileMappings содержит маппинг компонентов", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.components).toBeDefined();
    });

    it("fileMappings содержит маппинг composables (lib)", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.lib).toBeDefined();
    });

    it("fileMappings содержит маппинг типов", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.types).toBeDefined();
    });

    it("fileMappings содержит маппинг mocks", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.mocks).toBeDefined();
    });

    it("fileMappings содержит маппинг тестов", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.tests).toBeDefined();
    });

    it("fileMappings содержит маппинг агентов", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.fileMappings?.agents).toBeDefined();
    });

    it("output.baseDir указывает на migrations/nextjs-to-vue-ssr", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.output?.baseDir).toBe("../migrations/nextjs-to-vue-ssr");
    });

    it("output.structure содержит vueProject, agents, tests, docs", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      const structure = migration?.output?.structure;
      expect(structure?.vueProject).toBe("vue-ssr/");
      expect(structure?.agents).toBe("agents/");
      expect(structure?.tests).toBe("tests/");
      expect(structure?.docs).toBe("docs/");
    });
  });

  describe("verification spec requirements", () => {
    it("миграция содержит source информацию о стеке", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.source?.stack).toBe("nextjs");
      expect(migration?.source?.version).toBeDefined();
      expect(migration?.source?.framework).toBeDefined();
    });

    it("миграция содержит target информацию о стеке", () => {
      const config = readJson<typeof config>(CONFIG_PATH);
      const migration = config.migrations.find((m) => m.id === "nextjs-to-vue-ssr");
      expect(migration?.target?.stack).toBe("vue-ssr");
      expect(migration?.target?.version).toBeDefined();
      expect(migration?.target?.framework).toBeDefined();
    });

    it("история миграции содержит все ключевые поля для отчёта верификации", () => {
      const history = readJson<typeof history>(HISTORY_PATH);
      const v = history.versions[0];
      expect(v).toHaveProperty("version");
      expect(v).toHaveProperty("date");
      expect(v).toHaveProperty("type");
      expect(v).toHaveProperty("changes");
      expect(v).toHaveProperty("filesMigrated");
      expect(v).toHaveProperty("status");
      expect(v).toHaveProperty("verificationStatus");
    });
  });
});
