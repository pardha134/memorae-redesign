export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-grow">
        {children}
      </main>
    </div>
  )
}
