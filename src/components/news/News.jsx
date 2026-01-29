
const News = ({cont}) => {
  return (
    <div className="flex justify-center items-center gap-[100px] mt-[200px]">
      {
        cont.map((cart,index) => {
          return <div key={index} className="flex flex-col gap-[20px] items-start">
            <img src={cart.img} alt=""  className="rounded-[20px] w=[300px] h-[250px]"/>
            <h3 className="font-extrabold text-[26px]">{cart.title}</h3>
            <p className="font-bold text-[15px] font-mono">{cart.user}</p>
          </div>
        })
      }
    </div>
  )
}

export default News
