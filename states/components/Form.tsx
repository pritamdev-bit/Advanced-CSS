import React from 'react'

const cn = (...classes: string[]) => classes.filter(Boolean).join(' ')

function Form() {
    return (
        <div className='h-full w-full bg-gray-50 px-8 py-14'>
            <h1 className='text-transparent text-center text-4xl font-bold tracking-tighter bg-clip-text bg-gradient-to-b from-neutral-800 to-neutral-500'>
                This is a {" "}
                <span className='inline-block after:content-[" "] after:w-full after:h-full after:-z-10 after:bg-red-500 after:absolute after:inset-0 after:-skew-2 z-10 relative text-white'>
                    crazy
                </span>{" "}
                good form.
            </h1>
            {/* Form section */}
            <div className='my-12 flex flex-col gap-8 max-w-sm mx-auto'>
                <Group>
                    <Label htmlFor="firstname">First Name</Label>
                    <Input
                        type="text"
                        name="firstname"
                        id="firstname"
                        placeholder="John"
                     />
                </Group>
                <Group className="has-invalid:bg-red-50 has-invalid:after:content-['This_field_is_invalid'] after:text-red-400">
                    <Label htmlFor="email">Email</Label>
                    <Input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="yourname@domain.com"
                        className='invalid:border-red-300'
                     />
                </Group>
                <Group>
                    <Label htmlFor="company">Company</Label>
                    <Input
                        type="text"
                        name="company"
                        id="company"
                        placeholder="Your Company"
                     />
                </Group>
                <Group className='has-disabled:hover:after:content-["Message_field_is_disabled"] after:text-red-400'>
                    <Label htmlFor="message">message</Label>
                    <Input
                        disabled
                        type="text"
                        name="message"
                        id="message"
                        placeholder="Your message"
                        className='disabled:cursor-not-allowed disabled:opacity-80'
                     />
                </Group>
                <button 
                    className='bg-black hover:bg-neutral-700 transition-all duration-300 text-white py-2 rounded-md cursor-pointer hover:-translate-y-0.5 active:scale-98'>
                    Send the text now
                </button>
            </div>
        </div>
    )
}

const Group = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    return (
        <div className={cn('flex flex-col gap-2 p-2 rounded-md', className as string)}>
            {children}
        </div>
    )
}

const Label = ({ children, className, ...props }: { children: React.ReactNode, className?: string } & React.LabelHTMLAttributes<HTMLLabelElement>) => {
    return (
        <label
            {...props}
            className={cn(
            'after:content-["*"] after:text-red-500 after:ml-0.5',
            className as string
        )}>
            {children}
        </label>
    )
}

const Input = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => {
    return (
        <input
            {...props}
            className={cn('focus:outline-none shadow-[0.5px_0.5px_2px_0.5px_#00000020] focus:ring-2 ring-neutral-300 focus:ring-offset-2 focus:border-neutral-300 border border-transparent rounded-sm bg-gray-50 px-4 py-2 transition-all duration-200 placeholder:text-neutral-400/60', className as string)} />
    )
}

export default Form


// The old way to do:
// <div div div className = 'h-full w-full bg-gray-50 px-8 py-14' >
//     <h1 className='text-transparent text-4xl font-bold tracking-tighter bg-clip-text bg-gradient-to-b from-neutral-800 to-neutral-500'>
//         This is a {" "}
//         <div className='relative inline-block'>
//             <span className='relative text-white z-20'>crazy</span>
//             <span className='absolute inset-0 bg-red-500'></span>
//         </div>{" "}
//         good form.
//     </h1>
// </div>