import React from 'react';
import './desP.css'
import Nav from './Nav.jsx';
import image1 from './images/image2.jpg';
function DesP(){
return(
    <>
    <Nav showLogin={true}/>,
    <p id="h1a">Sauraha</p>
    <div id="im1">
    <img
      
      src={image1}
      
    />
    </div>,
    <div id="pr">
        <p>Sauraha is the popular town which lies in the edge of Chitwan National Park. Sauraha is also a tourist destination among foreigners and domestic tourist. Sauraha lies in the southern part of Nepal in Chitwan District of province no 3. Sauraha is the entry point of Chitwan National Park which is renowned for Jungle Safari Tour in Nepal. Sunset from the bank of Rapti river is one of the best things you can see in Sauraha.

Sauraha is only 25KM far from Narayanghat which is one of the biggest towns in Nepal.  Sauraha previously was not so developed in terms of infrastructure, however, now there is plenty of good hotel in Sauraha which offer good hospitality with modern facilities.

There are plenty of Hotels, Restaurants, Bars, Shops, Spa to explore the town during your visit to Sauraha. Sauraha is in the center of everything so this destination can be your Seminar destination in terms of geographical location. Sauraha is the middle meeting point for all the participants from all over the Nepal which can save you lots of revenue along with hassle travel.</p>
    </div>
    <iframe id="mp" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28290.392478820144!2d84.48707323685812!3d27.584256401938685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3994eee463a3ad43%3A0xc78816c56fd347c5!2sSauraha%2C%20Ratnanagar%2044200!5e0!3m2!1sen!2snp!4v1619407081960!5m2!1sen!2snp"></iframe>
    </>
);
}
export default DesP;