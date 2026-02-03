export default function OtherGames() {
  const whatsappNumber = '905551234567' // Admin WhatsApp number (example)
  const whatsappMessage = encodeURIComponent(
    'Hello, I would like to get information about other games.'
  )
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <div className="max-w-2xl mx-auto">
      <div className="pubg-gradient rounded-xl p-6 shadow-pubg-card mb-6">
        <h2 className="text-2xl font-bold mb-2 text-white">Other Games</h2>
        <p className="text-zinc-200 text-sm">
          For game account sales and in-game topup services for games other than PUBG Mobile, please contact us.
        </p>
      </div>

      <div className="bg-bg-card p-8 rounded-xl shadow-pubg-card border border-zinc-800 text-center">
        <div className="mb-6">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
          <h3 className="text-xl font-semibold mb-2 text-white">Contact Us via WhatsApp</h3>
          <p className="text-zinc-400 text-sm mb-6">
            For game account sales, in-game topup, and special requests for other games, you can contact us via WhatsApp.
          </p>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.763.372-.248.297-.99.965-.99 2.353 0 1.388 1.008 2.729 1.149 2.927.141.198 1.98 3.142 4.789 4.405.663.297 1.18.473 1.582.606.663.238 1.266.204 1.743.124.499-.084 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          Contact Us on WhatsApp
        </a>

        <div className="mt-8 pt-6 border-t border-zinc-800">
          <p className="text-zinc-500 text-xs">
            Our support team is usually active between 09:00 - 23:00, and will respond to you as soon as possible.
          </p>
        </div>
      </div>
    </div>
  )
}
