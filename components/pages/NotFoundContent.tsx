import en from "@/i18n/en";
import fr from "@/i18n/fr";

/** Shown in both languages, because a missing page has no language of its own. */
export function NotFoundContent() {
  return (
    <main id="main" className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center px-4 py-16">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-4xl font-semibold">{en.pages.notFound.title}</h1>
      <p className="mt-3 text-lg">{en.pages.notFound.text}</p>
      <p className="mt-6">
        <a href="/" className="btn-book">{en.pages.notFound.home}</a>
      </p>
      <hr className="my-10 border-ink/15" />
      <div lang="fr">
        <h2 className="text-3xl">{fr.pages.notFound.title}</h2>
        <p className="mt-3 text-lg">{fr.pages.notFound.text}</p>
        <p className="mt-6">
          <a href="/fr" className="btn-quiet">{fr.pages.notFound.home}</a>
        </p>
      </div>
    </main>
  );
}
