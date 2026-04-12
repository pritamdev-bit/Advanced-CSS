import React from 'react'

const cn = (...classes: string[]) => classes.filter(Boolean).join(' ');

const Component = () => {
  return (
    <div className={cn(
        "w-screen rounded-2xl min-h-100 bg-neutral-100",
        "bg-[radial-gradient(var(--color-neutral-200)_1px,transparent_1px)]",
        "[background-size:10px_10px]",
        "p-8 flex flex-col items-center justify-center group"
        // "mask-x-from-80%"
        )}>
          <h2 className={cn(
            "text-2xl font-bold mt-8 mb-2 tracking-tight",
            "text-black"
            )}>
              Learning Transformations in Tailwind
          </h2>
          <p className="max-w-sm mx-auto text-sm mb-8 text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 to-neutral-400">
            Hover over the image below to see a smooth 3D transformation effect. The card rotates and scales using css transforms and Tailwind's built-in classes
          </p>
          <div className={cn(
            "size-60 rounded-2xl bg-neutral-100 border border-neutral-200",
            "bg-[radial-gradient(var(--color-neutral-300)_1px,transparent_1px)]",
            "[background-size:10px_10px]",
            "shadow-2xl relative perspective-distant transform-3d",
            "group-hover:border-neutral-300 transition-all duration-300 ease-in"
            )}>
              <img src="https://images.pexels.com/photos/9654886/pexels-photo-9654886.jpeg" 
                alt="avatar" 
                className={cn(
                  "w-full h-full object-cover object-top transition-all duration-300 ease-in rounded-2xl",
                  "transform rotate-x-30 -rotate-y-30 rotate-z-30 translate-z-30",
                  "group-hover:rotate-x-0 group-hover:rotate-y-0 group-hover:rotate-z-0 group-hover:translate-z-0 group-hover:scale-90"
                  )}/>
            </div>
    </div>
  )
}

export default Component
