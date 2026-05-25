'use client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { useState } from 'react'

const Provider = ({children}: {children: React.ReactNode}) => {
    const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // cache 1 menit
            staleTime: 1000 * 60,

            // retry ketika error
            retry: 1,

            // refetch ketika tab focus
            refetchOnWindowFocus: false,
          },

          mutations: {
            retry: 1,
          },
        },
      })
  )
  return (
    <div>
         <QueryClientProvider client={queryClient}>
      {children}
         </QueryClientProvider>
    </div>
  )
}

export default Provider