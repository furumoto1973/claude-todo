export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold text-gray-900">
          <span className="mr-2" role="img" aria-label="チェックマーク">&#x2705;</span>
          TODO アプリ
        </h1>
      </div>
    </header>
  )
}
