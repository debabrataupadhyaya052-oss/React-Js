import {motion} from "motion/react";

export default function Reveal ({children, className=""}){
    return (
        <motion.div
        className={className}
       initial={{opacity:0,y:24}}
       whileInview={{opacity:1,y:0}}
       iviewport={{once:true,amount:0.1}}
       transition={{duration:0.6, ease:"easeout"}}        
        >

        </motion.div>
    );
}