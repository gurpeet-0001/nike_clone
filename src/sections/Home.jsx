import Hero from './Hero'
import PopularProducts from './PopularProducts'
import SuperQuality from './SuperQuality'
import Services from './Services'
import SpecialOffers from './SpecialOffers'
import CustomerReviews from './CustomerReviews'
import Subscribe from './Subscribe'
import Footer from './Footer'

export function Home() {
    return(
        <main className="relative overflow-hidden">
      
      <section className="xl:padding-l wide:padding-r padding-b">
        <Hero />
      </section>
      
      <section className="padding sm:!pt-0 max-sm:!pt-[6rem]">
        <PopularProducts />
      </section>
      
      <section className="padding sm:!pt-0 max-sm:!pt-[6rem]">
        <SuperQuality />
      </section>
      
      <section className="padding-x py-10 sm:!pt-0 max-sm:!pt-[6rem]">
        <Services />
      </section>
      
      <section className="padding sm:!pt-0 max-sm:!pt-[6rem]">
        <SpecialOffers />
      </section>
      
      <section className="bg-pale-blue dark-bg padding sm:!pt-0 max-sm:!pt-[6rem]">
        <CustomerReviews />
      </section>
      
      <section className="padding-x sm:py-32 py-16 w-full sm:!pt-16 max-sm:!pt-[6rem]">
        <Subscribe />
      </section>
      
      
      
    </main>
    )
}

export default Home