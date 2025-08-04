import {Hero} from './components/Hero';
import {FeaturedProducts} from './components/FeaturedProducts';
import {Testimonials} from './components/Testimonials';
import {Faq} from './components/Faq';
import {useEffect} from 'react';

export const HomePage=({title})=>{
    console.log(title);
    useEffect(()=>{
        document.title=title;
    },[title]);
    return(
        
        <main> 
            <div>
              
                <Hero/>
                <FeaturedProducts/>
                <Testimonials/>
                <Faq/>

    </div>
    </main>
       
    )
}