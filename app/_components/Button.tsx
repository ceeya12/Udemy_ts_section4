import {ComponentPropsWithoutRef} from "react";

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
    href?: never;
} ;

type AnchorProps = ComponentPropsWithoutRef<'a'> & {
    href?: string;
};

//type predicate
//this returns a boolean but that if boolean value is true this argument that has been passed to the function

function isAnchorProps(props: ButtonProps | AnchorProps): props is AnchorProps{
    return 'href' in props;
}

function Button(props: ButtonProps | AnchorProps) {

    // const {element, ...otherProps} = props;
    if (isAnchorProps(props)) {
        return (<a className='button' {...props}>

        </a>);
    }

    return (
        <button className='button' {...props}></button>
    );
}

export default Button;