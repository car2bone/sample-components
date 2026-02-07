import React, { useRef, useState } from 'react'

type Props = {
    length: number;
    onComplete: (value: string) => void;
}
const RE_DIGIT = new RegExp(/^\d+$/);

const Pin = (props: Props) => {
    const inputReference = useRef([]);
    const [OTP, setOTP] = useState<string[]>(Array(props.length).fill(''));


    const moveForwad = (target: HTMLElement) => {
        const nextElementSibling =
            target.nextElementSibling as HTMLInputElement | null;

        if (nextElementSibling) {
            nextElementSibling.focus();
        }
    };
    const movePrev = (target: HTMLElement) => {
        const previousElementSibling =
            target.previousElementSibling as HTMLInputElement | null;

        if (previousElementSibling) {
            previousElementSibling.focus();
        }
    };

    const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
        props.onComplete(OTP.join(''))
    };


    const handleInput = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const input = e.target;
        let inputValue = input.value.trim();
        const isInputValueDigit = RE_DIGIT.test(inputValue);

        if (!isInputValueDigit && inputValue !== '') {
            return;
        }

        inputValue = isInputValueDigit ? inputValue : ' ';

        const targetValueLength = inputValue.length;

        if (targetValueLength === 1) {
            const newPin = [...OTP];
            newPin[index] = inputValue;
            setOTP(newPin);

            if (!isInputValueDigit) {
                return;
            }

            moveForwad(input);
        } else if (targetValueLength === props.length) {
            const paste = inputValue.split('');
            const inputs = Array.from(Array(props.length));

            inputs.forEach((element, i) => {
                inputReference[i].value = paste[i] || "";
            });

            input.blur();
        }

    };

    const handleBackspaceAndEnter = (e: any, index: number) => {
        const { key } = e;
        const target = e.target as HTMLInputElement;

        if (key === 'ArrowRight' || key === 'ArrowDown') {
            e.preventDefault();
            return moveForwad(target);
        }

        if (key === 'ArrowLeft' || key === 'ArrowUp') {
            e.preventDefault();
            return movePrev(target);
        }

        const targetValue = target.value;

        if (e.key === "Backspace" && !targetValue && index > 0) {
            movePrev(e.target);
        }
        if (e.key === "Enter" && targetValue && index < props.length - 1) {
            moveForwad(e.target);
        }
    };

    const inputOnFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        const { target } = e;

        // keep focusing back until previous input
        // element has value
        const prevInputEl =
            target.previousElementSibling as HTMLInputElement | null;

        if (prevInputEl && prevInputEl.value === '') {
            return prevInputEl.focus();
        }

        target.setSelectionRange(0, target.value.length);
    };

    return (
        <div className="flex flex-col">
            <div class="flex justify-between">
                {OTP.map((_, index) => (
                    <input
                        key={index}
                        type="tel"
                        ref={(ref) => (inputReference[index] = ref as HTMLInputElement)}
                        onInput={(e) => handleInput(e, index)}
                        onKeyUp={(e) => handleBackspaceAndEnter(e, index)}
                        onFocus={(e) => inputOnFocus(e)}

                        className="m-2 border border-gray-500 w-10 h-10 text-center"
                    />
                ))}
            </div >
            <button onClick={handleClick} className="m-2 bg-red-600 font-semibold text-white w-full py-2 hover:text-slate-400 transition-colors duration-100  rounded-sm my-3">
                Verify
            </button>
        </div>
    )
} // 123456

export default Pin