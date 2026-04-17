"use client"

import React from 'react'
import { cn } from '../content'
import Image from 'next/image'
import { IconAddressBook, IconAlarm, IconApple, IconMessage, IconPlus, IconX } from '@tabler/icons-react'
import { AnimatePresence, motion } from 'motion/react'

export default function Card() {
    const [open, setOpen] = React.useState(true)
    return (
        <>
           <AnimatePresence>
           {open 
                && 
                <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.98,
                    filter: 'blur(10px)',
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                }} 
                exit={{ 
                    opacity: 0,
                    scale: 0.98,
                    filter: 'blur(10px)', 
                }}
                transition={{
                    duration: 0.5,
                    ease: 'easeInOut'
                }}
                className={cn(
                'w-72 min-h-[26rem] h-[32rem] rounded-xl bg-white',
                'shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)]',
                'p-6 flex flex-col'
            )}>
                <h2 className="text-[14px] font-bold">Animation on Hover & Exit</h2>
                <p className="text-[12px] text-neutral-600 mt-2">Hover over the card to see the animation</p>
                <div className="flex items-center justify-center">
                    <button
                        onClick={() => setOpen(!open)}
                        className='flex cursor-pointer items-center gap-1 text-[14px] mt-4 shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] rounded-md px-2 py-1'>
                        <Image
                            src="/image.png"
                            width={50}
                            height={50}
                            className='h-4 w-4'
                            alt="motion logo" />
                        Framer Motion
                        <IconX className="h-4 w-4 opacity-60" />
                    </button>
                </div>
                <div className="flex-1 bg-gray-100 mt-4 rounded-lg border border-dashed border-neutral-200 relative">
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.98,
                            filter: 'blur(10px)',
                        }}
                        whileHover={{
                            opacity: 1,
                            scale: 1.05,
                            filter: 'blur(0px)',
                        }}
                        transition={{
                            duration: 0.3,
                            ease: 'easeInOut',
                        }}
                        className="absolute border border-neutral-200 inset-0 h-full w-full bg-white rounded-lg divide-y divide-neutral-300">
                        <div className='flex gap-2 p-4'>
                            <div className="h-7 w-7 flex-shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md flex items-center justify-center">
                                <IconMessage className='h-4 w-4 text-neutral-600' />
                            </div>
                            <div className='flex flex-col'>
                                <p className='text-[12px] text-neutral-600'>
                                    Message Circle
                                </p>
                                <p className='text-[12px] text-neutral-400 mt-1'>
                                    Tabler UI components
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-2 p-4'>
                            <div className="h-7 w-7 flex-shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md flex items-center justify-center">
                                <IconAddressBook className='h-4 w-4 text-neutral-600' />
                            </div>
                            <div className='flex flex-col'>
                                <p className='text-[12px] text-neutral-600'>
                                    Address Book
                                </p>
                                <p className='text-[12px] text-neutral-400 mt-1'>
                                    Tabler UI components
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-2 p-4'>
                            <div className="h-7 w-7 flex-shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md flex items-center justify-center">
                                <IconAlarm className='h-4 w-4 text-neutral-600' />
                            </div>
                            <div className='flex flex-col'>
                                <p className='text-[12px] text-neutral-600'>
                                    Alarm Clock
                                </p>
                                <p className='text-[12px] text-neutral-400 mt-1'>
                                    Tabler UI components
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-2 p-4'>
                            <div className="h-7 w-7 flex-shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md flex items-center justify-center">
                                <IconApple className='h-4 w-4 text-neutral-600' />
                            </div>
                            <div className='flex flex-col'>
                                <p className='text-[12px] text-neutral-600'>
                                    Apple Fruit
                                </p>
                                <p className='text-[12px] text-neutral-400 mt-1'>
                                    Tabler UI components
                                </p>
                            </div>
                        </div>
                        <div className='flex gap-2 p-4 items-center justify-center'>
                            <div className="h-4 w-4 flex-shrink-0 bg-gradient-to-br shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] bg-white rounded-md flex items-center justify-center">
                                <IconPlus className='h-3 w-3 text-neutral-600' />
                            </div>
                            <div className='flex flex-col'>
                                <p className='text-[12px] text-neutral-400 mt-1'>
                                    Create Project
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>}
            </AnimatePresence>
        </>
    )
}


// Animate Presence for exit animation. Use it before Boolean value