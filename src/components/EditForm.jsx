export function EditForm() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <section id="product-section">
        <header className="mb-6 border-b border-gray-200 pb-4 pt-2">
          <h1 className="text-2xl font-light tracking-tight text-gray-900 md:text-3xl">
            Edit Article/ Update Article
          </h1>
        </header>

        <div className="w-full rounded-lg border border-gray-200 bg-white shadow-xs">
          <form
            id="product-form"
            className="w-full space-y-4 px-4 py-5 text-sm"
          >
            <div>
              <label
                htmlFor="product-name"
                className="block font-medium text-gray-700"
              >
                Title{" "}
                <span className="text-red-600" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="product-name"
                type="text"
                placeholder="Enter product name"
                autoComplete="off"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="product-category"
                className="block font-medium text-gray-700"
              >
                Category{" "}
                <span className="text-red-600" aria-hidden="true">
                  *
                </span>
              </label>
              <select
                id="product-category"
                defaultValue=""
                required
                className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2"
              >
                <option value="" disabled>
                  -- Select Category --
                </option>
                <option value={1}>Dev Tools</option>
                <option value={2}>Comics</option>
                <option value={3}>E-Commerce</option>
                <option value={4}>Architecture</option>
                <option value={5}>Competition</option>
                <option value={6}>Career</option>
                <option value={7}>Database Management</option>
                <option value={8}>Programming Languages</option>
                <option value={9}>Software Testing</option>
                <option value={10}>Virtual Reality</option>
                <option value={11}>Internet of Things</option>
                <option value={12}>Game Development</option>
                <option value={13}>Blockchain</option>
                <option value={14}>Cloud Computing</option>
                <option value={15}>Cybersecurity</option>
                <option value={16}>Architecture</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="product-desc"
                className="block font-medium text-gray-700"
              >
                Content{" "}
                <span className="text-red-600" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id="product-desc"
                type="text"
                placeholder="Enter product description"
                autoComplete="off"
                required
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div>
              <label
                htmlFor="product-image"
                className="block font-medium text-gray-700"
              >
                Image
              </label>
              <input
                id="product-image"
                type="text"
                placeholder="Enter product image URL"
                autoComplete="off"
                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href="/articles"
                className="rounded-full border border-gray-300 px-4 py-2.5 text-center font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </a>

              <button
                type="submit"
                className="rounded-full bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
