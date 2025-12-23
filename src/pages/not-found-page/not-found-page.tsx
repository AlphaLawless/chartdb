export const NotFoundPage: React.FC = () => {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-screen-xl px-4 py-8 lg:px-6 lg:py-16">
        <div className="mx-auto max-w-screen-sm text-center">
          <h1 className="mb-4 font-extrabold text-7xl text-primary tracking-tight lg:text-9xl">
            404
          </h1>
          <p className="mb-4 font-bold text-3xl text-gray-900 tracking-tight md:text-4xl">
            Something's missing.
          </p>
          <p className="mb-4 font-light text-gray-500 text-lg">
            Sorry, we can't find that page. You'll find lots to explore on the
            home page.
          </p>
        </div>
      </div>
    </section>
  );
};
