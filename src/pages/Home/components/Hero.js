import heroImage from '../../../assets/images/hero.avif';
import { Link } from 'react-router-dom';
export const Hero=()=>{
    return(
        <section className="flex flex-col lg:flex-row dark:text-slate-100 items-center">
            <div className="text my-5"> 
                
                        <h1 className="text-5xl font-bold">The Ultimate Guide to eBook Store</h1>
                    <p className="text-2xl my-7 px-1 dark:text-slate-300">CodeBook is the world's most popular and authoritative source for computer science ebooks. Find ratings and access to the newest books digitally.</p>
                    <Link to="/products" className="bg-blue-500 text-white px-4 py-2 rounded-md">Explore eBooks</Link>
    
                    </div>
                    <div className="visual my-5 lg:max-w-lg">
                        <img className="rounded-lg mx-h-full" src={heroImage} alt="hero"/>
                    </div>
              
            

        </section>
    )
}