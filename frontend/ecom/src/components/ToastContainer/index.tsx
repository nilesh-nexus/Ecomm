import { toast, ToastContainer } from "react-toastify"

const Toast = ({msg,type}) =>{
    if(type === 'success'){
        toast.success(msg)
    }else{
        toast.error(msg)
    }
    return(
        <main>
            <div>
                <ToastContainer />
            </div>
        </main>
    )
}

export default Toast