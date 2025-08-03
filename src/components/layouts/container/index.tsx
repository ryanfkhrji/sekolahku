export const Container = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto max-w-full px-4 md:px-10">
      {children}
    </div>
  )
}