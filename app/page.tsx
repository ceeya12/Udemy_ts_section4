'use client';
import Input from "@/app/_components/Input";
import Button from "@/app/_components/Button";
import Container from "@/app/_components/Container";
import {useRef} from "react";
import Form from "@/app/_components/Form";
import {FormHandle} from "@/app/_components/Form";

export default function Home() {
    // const input = useRef<HTMLInputElement>(null);

    const customForm = useRef<FormHandle>(null);

    function handleSave(data: unknown){
        const extractedData = data as {name: string; age: string;};
        console.log(extractedData);
        customForm.current?.clear();
    }

    return (
        <main>
            <Form onSave={handleSave} ref={customForm}>
                <Input type='text' label="Name" id='name'/>
                <Input type='number' label="Age" id='age'/>
                <p>
                    <Button>Save</Button>
                </p>
            </Form>
        </main>
    );
}
