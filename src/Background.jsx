
import backgroundDesktop from "./assets/images/background-desktop.png"
import patternSqui from "./assets/images/pattern-squiggly-line-bottom-desktop.svg"

export default function Background(){


    return(

        <>
            <img src={backgroundDesktop} alt="" />
            <img className='pattern' src={patternSqui} alt="" />
        </>

    )
}