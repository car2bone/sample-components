import React from 'react'

type ButtonType = 'button' | 'submit' | 'reset' | undefined;
interface ButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    size?: "default" | "field" | "lg" | "md" | "sm" | "small" | "xl" | "2xl" | undefined;
    small?: boolean | undefined;
    disabled?: boolean | undefined;
    title: string;
    handleClick?: () => void;
    type?: ButtonType;
    styles?: string;
}


const Button = (props: ButtonProps) => {
    return (
        <div className="relative m-4 max-w-[fit-content] group">

            <button
                //className={`${props.styles}rounded-sm my-3`}
                type={props?.type}
                title={props.title}
                disabled={props.disabled}
                onClick={props?.handleClick}
            >
                {props.childern}
            </button>
        </div>
    );
};

export default Button