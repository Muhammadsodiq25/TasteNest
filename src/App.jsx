import Banner from "./components/banner/Banner"
import Deal from "./components/deal/Deal"
import Good from "./components/good/Good"
import Header from "./components/header/Header"
import News from "./components/news/News"
import Taste from "./components/taste/Taste"
import Sponsor from "./components/sponsor/Sponsor"
import headerLogo from "./assets/header-logo.png"
import bannerImg from "./assets/banner-img.png"
import tasteImg1 from "./assets/taste-img1.png"
import tasteImg2 from "./assets/taste-img2.png"
import tasteImg3 from "./assets/taste-img3.png"
import goodImg from "./assets/good-img.png"
import Footer from "./components/footer/Footer"
import sponsorImg1 from "./assets/sponsor-img1.png"
import sponsorImg2 from "./assets/sponsor-img2.png"
import sponsorImg3 from "./assets/sponsor-img3.png"
import sponsorImg4 from "./assets/sponsor-img4.png"
import sponsorImg5 from "./assets/sponsor-img5.png"
import sponsorImg6 from "./assets/sponsor-img6.png"
import dealImg from "./assets/deal-img.png"
import newsImg1 from "./assets/news-img1.png"
import newsImg2 from "./assets/news-img2.png"
import newsImg3 from "./assets/news-img3.png"

const header__links = ['Home','About Us','Shop','Blog','Pages','Contact']

const good__ul = ['✅Quality foods natural gradient','✅Award-winning Restaurant','✅Healthy Food','✅individually styled bedrooms']

const deal__ul = ['✅Fresh & Tasty','✅Best in organic foods','✅100 Fresh Ingredients','✅Better for your Health']

const news__cont = [
  {
    id: 1,
    title: "Creamy Chicken Alfredo",
    user: "Willimes Thomas",
    img: newsImg1,
  },
    {
    id: 2,
    title: "Air Fryer Salmon",
    user: "Willimes Thomas",
    img: newsImg2,
  },
    {
    id: 3,
    title: "Supporting food flavors",
    user: "Willimes Thomas",
    img: newsImg3,
  },
]

const footer__cont = [
  {
    title: "About",
    links: ['Fredoka One','Special Dish','Reservation','Contact']
  },
  {
    title: "Menu",
    links: ['Steaks','Burgers','Coctails','Bar B Q','Desserts']
  },
  {
    title: "Newsletter",
    links: ['Get recent news and updates.','Burgers','Coctails','New recipes','Subscribe']
  },
]

const App = () => {
  return (
    <div className="m-[0 auto] py-[10px] px-[100px]">
      <Header logo={headerLogo} links={header__links}/>
      <Banner img={bannerImg} titleTop={"Best Food for"} titleBot={"Best Restaurants"} subtitle={"Arriving from Paris in 1986"} formBtn={"Reserve a Table"}/>
      <Taste subtitle={"Nisl quam nestibulum ac quam nec odio elementu aucan ligula. Orci varius natoque pena tibus et maum ac quam nec odio rbine."} img1={tasteImg1} img2={tasteImg2} img3={tasteImg3} welcome={"Welcome to Foodio"}/>
      <Good btn={"Reserve a Table"} img={goodImg} title={"Good Food Steak & Great Restourant"} ul={good__ul}/>
      <Sponsor img1={sponsorImg1} img2={sponsorImg2} img3={sponsorImg3} img4={sponsorImg4} img5={sponsorImg5} img6={sponsorImg6}/>
      <Deal img={dealImg} title={"Shroom Bacon Burger"} ul={deal__ul} btn={"Add to cart"}/>
      <News cont={news__cont}/>
      <Footer cont={footer__cont}/>
    </div>
  )
}

export default App
