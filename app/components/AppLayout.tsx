import React from 'react'
import PageTitle from './PageTitle'

export default function AppLayout({title, children}: { title: string, children: React.ReactNode}) {
  return (
    <main className="h-full w-full flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-2 w-full h-full">
        <PageTitle title={title}/>
        {children}
      
      </div>
    </main>
  )
}
