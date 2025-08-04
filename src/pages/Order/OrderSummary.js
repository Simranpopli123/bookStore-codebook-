import {OrderSuccess} from './components/OrderSuccess';
import {OrderFail} from './components/OrderFail';
import {useLocation, Navigate} from 'react-router-dom';

export const OrderSummary=()=>{
    const {state}=useLocation();
    
    // If no state exists, redirect to home page
    if (!state) {
        return <Navigate to="/" replace />;
    }
    
    console.log(state.data);
    const status=state.status;
    
    return(
        <main>
            {status?<OrderSuccess data={state.data}/>:<OrderFail/>}
        </main>
    )
}