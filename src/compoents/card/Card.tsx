import React, { forwardRef, HTMLAttributes } from 'react'

type Props = {
    children: React.ReactNode
}

const Card = (props: Props) => {
    return (
        <div className="min-h-[calc(102vh-74px)] flex justify-center items-center">
            <div className="flex max-w-md flex-col bg-gray-100 shadow-md rounded-lg p-6">
                {props.children}
            </div>
        </div>
    )
}

const CardBody = forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div ref={ref} className={"p-6 pt-0 " + className} {...props} />
));
CardBody.displayName = "CardBody";


const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={"flex items-center gap-4 px-6 pb-6 " + className}
            {...props}
        />
    ),
);
CardFooter.displayName = "CardFooter";

export { Card, CardBody, CardFooter }