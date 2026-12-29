import Link from "next/link";
import NavEffects from "./NavEffects";

// Top nav used on the Work and Info pages.
export default function SiteNav({ hasHero = false }: { hasHero?: boolean }) {
  // Pages without the intro hero show the nav from the first paint.
  const style = hasHero ? undefined : { opacity: 1, pointerEvents: "auto" as const };
  return (
    <>
      <nav style={style}>
        <div className="nav-left">
          <Link className="nav-button" href="/">
            Work
          </Link>
          <Link className="nav-button" href="/info">
            Info
          </Link>
        </div>
        <h1>Elliott Romano</h1>
        <div className="nav-right">
          <button className="view-toggle">List</button>
          <button className="view-toggle">Grid</button>
        </div>
      </nav>
      <h1 className="title-blend" style={hasHero ? undefined : { opacity: 1 }}>
        Elliott Romano
      </h1>
      <NavEffects hasHero={hasHero} />
    </>
  );
}
