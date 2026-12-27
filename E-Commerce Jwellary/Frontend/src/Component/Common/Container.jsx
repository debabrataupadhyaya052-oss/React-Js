export default function Container ({childern, className=''}){
    return(
        <div className={'container ${className}'}>
            {childern}

        </div>
    );
}