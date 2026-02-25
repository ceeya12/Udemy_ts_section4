'use client';
import {ComponentPropsWithoutRef, FormEvent, forwardRef, useImperativeHandle, useRef} from "react";
import {reset} from "next/dist/lib/picocolors";

export type FormHandle = {
    clear: ()=> void;
}

type FormProps = ComponentPropsWithoutRef<'form'> & {
    onSave: (value: unknown)=> void;
};


const Form = forwardRef<FormHandle, FormProps>(function Form({onSave, children, ...otherProps}, ref) {

    const form = useRef<HTMLFormElement>(null);

    useImperativeHandle(ref, ()=> {
        return {
            clear(){
                form.current?.reset();
            }
        }
    });

    function handleSubmit(event: FormEvent<HTMLInputElement>){
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData);
        onSave(data);


    }

    return (
        <form onSubmit={handleSubmit} {...otherProps}>
            {children}
        </form>
    );
})

export default Form;