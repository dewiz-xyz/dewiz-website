import Link from "next/link";
import Layout from "../components/layout";
import c from "../styles/site.module.css";

export default function NotFound() {
  return (
    <Layout title="Page not found" description="This page could not be found.">
      <section className={`${c.hero} ${c.homeHero}`}>
        <div className={c.hero__copy}>
          <span className={c.eyebrow}>Error 404</span>
          <h1>Page not found.</h1>
          <div className={c.actions}>
            <Link className={c.buttonPrimary} href="/">Back to Dewiz</Link>
          </div>
        </div>
        <div className={c.homeArtwork} aria-hidden="true" />
      </section>
    </Layout>
  );
}
