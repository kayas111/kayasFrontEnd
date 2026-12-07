import { PaymentsNav } from "./PaymentsNav"

export function PaymentsHomepage(){
    return(
    
    <div style={{padding:"5px"}}>
<div class="row">
    <div class="col-md-3"></div>
    <div class="col-md-6">


     
<div class="section1">
<div class="section1heading">Tickets & Payments</div>
        <div class="pageDescription">Create tickets/services or pay for them online.</div>

<div style={{paddingBottom:"20px",paddingTop:"8px"}}>
<PaymentsNav/>
</div>
</div>

    </div>
    <div class="col-md-3"></div>
</div>
    </div>)
}

export default PaymentsHomepage