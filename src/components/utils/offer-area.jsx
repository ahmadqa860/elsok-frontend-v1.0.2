import React from 'react';
import "../../css/fonts-colors.css";
import comingSoonImage1 from "../../img/bg-img/sportCategory.jpg";
import comingSoonImage2 from "../../img/bg-img/slideImage1.jpeg";
import comingSoonImage3 from "../../img/bg-img/slideImage2.jpg";



function OfferArea() {

    return (

        <div className="top_catagory_area clearfix mb-50">
        <div className="container">
            <div className="row">
                <div className="col-12 mt-50 d-flex justify-content-center">
                    <h4 className="Lemonada-font">قريبا في موقعنا</h4>
                </div>
                <div className="col-12 col-md-4">
                    <div className="single_catagory_area mt-30">
                        
                            <img src={comingSoonImage1} alt="Coming soon 1"/>
                        
                    </div>
                </div>

                
                <div className="col-12 col-md-4">
                    <div className="single_catagory_area mt-30">
                        
                            <img src={comingSoonImage2} alt="Coming soon 2"/>
                        
                    </div>
                </div>

                
                <div className="col-12 col-md-4">
                    <div className="single_catagory_area mt-30">
                       
                            <img src={comingSoonImage3} alt="Coming soon 3"/>
                       
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    );
};


export default OfferArea;