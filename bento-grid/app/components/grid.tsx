import React from 'react'
import { cn } from '../utilities/cn'
import { BrainIcon } from 'lucide-react'

const GridComponent = () => {
    return (
        <div className='max-w-5xl py-20 mx-auto bg-gray-100 dark:bg-gray-950 border-x border-neutral-200 dark:border-neutral-800 min-h-screen'>
            <div className='grid lg:grid-cols-2 grid-cols-1 divide-x divide-y divide-neutral-200 dark:divide-neutral-800'>
                <Card>
                    <CardHeader>
                        <BrainIcon />
                        <CardTitle>LLM Model Selector</CardTitle>
                    </CardHeader>
                    <CardDescription>
                        Track real-time activity of agents with detailed records of triggers, tools used, outcomes, and timestamps.
                    </CardDescription>
                    <CardSkeleton>
                        <div className='h-full w-full'></div>
                    </CardSkeleton>
                </Card>
                <Card>
                    <CardHeader>
                        <BrainIcon />
                        <CardTitle>LLM Model Selector</CardTitle>
                    </CardHeader>
                    <CardDescription>
                        Track real-time activity of agents with detailed records of triggers, tools used, outcomes, and timestamps.
                    </CardDescription>
                    <CardSkeleton>
                        <div className='h-full w-full'></div>
                    </CardSkeleton>
                </Card>
                <Card className='lg:col-span-2'>
                    <CardHeader>
                        <BrainIcon />
                        <CardTitle>LLM Model Selector</CardTitle>
                    </CardHeader>
                    <CardDescription>
                        Track real-time activity of agents with detailed records of triggers, tools used, outcomes, and timestamps.
                    </CardDescription>
                    <CardSkeleton>
                        <div className='h-full w-full'></div>
                    </CardSkeleton>
                </Card>
            </div>
        </div>
    )
}

const CardSkeleton = ({ children }: { children: React.ReactNode }) => {
    return <div
        className='h-60 w-full my-4 bg-gray-50 rounded-lg dark:bg-gray-800 overflow-hidden bg-[radial-gradient(#a3a3a3_1px,_transparent_1px)] dark:bg-[radial-gradient(#fffff_1px,_transparent_1px)] bg-[length:10px_10px] mask-radial-from-40%'>
        {children}
    </div>
}

const Card = ({ className, children }: {
    className?: string,
    children: React.ReactNode
}) => {
    return (
        <div className={cn("bg-white dark:bg-black p-4", className)}>
            {children}
        </div>
    )
}

const CardHeader = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <div className={cn("flex items-center gap-2", className)}>
            {children}
        </div>
    )
}

const CardTitle = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <h2 className={cn("text-lg font-medium tracking-tight", className)}>{children}</h2>
    )
}

const CardDescription = ({ className, children }: { className?: string, children: React.ReactNode }) => {
    return (
        <p className={cn("text-base text-neutral-400", className)}>{children}</p>
    )
}

export default GridComponent
