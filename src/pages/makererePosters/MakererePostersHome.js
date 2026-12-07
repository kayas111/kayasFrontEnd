import { Link } from "react-router-dom/cjs/react-router-dom.min"

export function MakererePostersHome(){


return(<>
<div class="componentPadding">
    <div class="row">
       <div class="col-md-3"></div>
       <div class="col-md-6">
        <div class="section1">
        <div class="section1heading">Makerere updates/posters</div>
        <div class="pageDescription">
          See headlines or details of what will happen around campus.
        </div>
      
        
<div style={{paddingTop:"30px",paddingBottom:"60px"}}>

<div class="flexDisplayWithGap">
  <div><Link to={`/pages/makerereposters/makererepostersheadlines/703852178`}><div class="btn btn-sm btn-warning">See headlines only (FREE)</div></Link></div><p></p>
  <div><Link to={`/pages/makerereposters/makerereposters`}> <div class="btn btn-sm btn-success">See details of all posters</div> </Link></div>
    

  
  
  </div>







</div>



</div>


       </div>
       <div class="col-md-3"></div>
    </div>
    
    </div> 
</>)






}
 export default MakererePostersHome