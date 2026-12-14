import { renderToStaticMarkup } from "react-dom/server";
import RootLayout from "../../src/app/layout";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe("root layout", () => {
  it("renders route content while the browser mock service worker starts", () => {
    const markup = renderToStaticMarkup(
      <RootLayout params={Promise.resolve({})}>
        <span>Route content</span>
      </RootLayout>
    );

    expect(markup).toContain("Route content");
  });
});
