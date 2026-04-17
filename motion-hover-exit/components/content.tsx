import { Geist } from 'next/font/google'
import React from 'react'
import Card from './ui/card'

export const cn = (...classes: string[]) => classes.filter(Boolean).join(' ')

export default function Content() {
  return (
    <div
      className={cn(
        'h-screen flex items-center justify-center bg-gray-100',
      )}>
      <Card />
    </div>
  )
}
