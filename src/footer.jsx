
function Footer() {
  return (
    <footer className="w-full bg-[#030817] text-white">

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-8">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">

          {/* Column 1: About */}
          <div>
            <h1 className="mb-6 text-5xl font-extrabold text-orange-500">
              FITZONE
            </h1>

            <p className="mb-8 max-w-md text-base leading-8 text-gray-300 sm:text-lg">
              Transform your body and build a healthier lifestyle
              with FITZONE. We provide a friendly environment,
              modern equipment, and professional fitness guidance.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4">
              <a href="#" aria-label="Facebook"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 font-bold transition hover:bg-orange-500">
                f
              </a>

              <a href="#" aria-label="Instagram"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 font-bold transition hover:bg-orange-500">
                IG
              </a>

              <a href="#" aria-label="YouTube"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 font-bold transition hover:bg-orange-500">
                ▶
              </a>

              <a href="#" aria-label="Twitter"
                className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 font-bold transition hover:bg-orange-500">
                X
              </a>
            </div>
          </div>

          {/* Column 2: Contact */}
          <div>
            <h2 className="mb-10 text-3xl font-bold">
              GET IN TOUCH
            </h2>

            <div className="space-y-7 text-base text-gray-300 sm:text-lg">

              <div className="flex items-center gap-5">
                <span className="text-2xl">✉</span>
                <a href="mailto:info@fitzone.com"
                  className="break-all hover:text-orange-500">
                  info@fitzone.com
                </a>
              </div>

              <div className="flex items-center gap-5">
                <span className="text-2xl">📍</span>
                <p>Dhangadhi-3, Kailali, Nepal</p>
              </div>

              <div className="flex items-center gap-5">
                <span className="text-2xl">☎</span>
                <a href="tel:+9779814644230"
                  className="hover:text-orange-500">
                  +977 9814644230
                </a>
              </div>
            </div>

            <a
              href="#contact"
              className="mt-12 inline-flex rounded-full bg-orange-500 px-12 py-6 text-lg font-bold transition hover:bg-orange-600"
            >
              Let's Talk
            </a>
          </div>

          {/* Column 3: Stay Connected */}
          <div>
            <h2 className="mb-10 text-3xl font-bold">
              STAY CONNECTED
            </h2>

            <p className="mb-10 text-base leading-8 text-gray-300 sm:text-lg">
              "Stay connected with FITZONE for fitness tips,
              workout updates, gym news, and special membership offers."
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for subscribing to FITZONE!");
              }}
              className="flex flex-col gap-3 rounded-3xl bg-slate-900 p-2 sm:flex-row sm:items-center sm:rounded-full"
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-4 text-white outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                className="rounded-full bg-orange-500 px-8 py-4 font-bold transition hover:bg-orange-600"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 px-4 py-5 text-center">
        <p className="text-sm text-gray-400 sm:text-base">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-orange-500">
            FITZONE Gym.
          </span>{" "}
          All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
