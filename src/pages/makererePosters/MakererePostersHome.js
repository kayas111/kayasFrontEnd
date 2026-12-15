import { Link } from "react-router-dom/cjs/react-router-dom.min"
import newstoday from '../imgs/newstoday.jpg'
export function MakererePostersHome(){


return(<>
<div class="componentPadding">
    <div class="row">
       <div class="col-md-3"></div>
       <div class="col-md-6" >
       <div style={{fontSize:"25px",textAlign:"center",paddingTop:"30px",paddingBottom:"25px"}}>Know what will happen in and around Makerere</div><p></p>


<div class="section1" style={{margin:"auto"}}>
<div style={{display:"flex",paddingBottom:"20px",paddingTop:"60px"}}>
<img style={{margin:"auto"}} loading='lazy' src={newstoday} class=" d-block w-50" />



</div>

<div style={{paddingTop:"30px",paddingBottom:"60px",display:"flex"}}>

 

<span style={{margin:"auto"}} class="flexDisplayWithGap">
  
  <div><Link to={`/pages/makerereposters/makererepostersheadlines/703852178`}><div class="btn btn-sm btn-warning">See headlines only (FREE)</div></Link></div><p></p>
  <div><Link to={`/pages/makerereposters/makerereposters`}> <div class="btn btn-sm btn-success">See details of all posters</div> </Link></div>
    

  
  
  </span>







</div>
</div>


       </div>
       <div class="col-md-3"></div>
    </div>
    
    </div> 
</>)






}
 export default MakererePostersHome