
const Banner = ({titleTop,titleBot,subtitle,formBtn,img}) => {
  return (
    <div className="flex justify-center gap-[100px] items-center mt-[68px]">
      <div className="flex flex-col items-start gap-[20px]">
        <h1 className="text-start font-mono text-[60px] font-extrabold text-black">{titleTop} <br /> <span className="bg-[#FFD40D] rounded-[50px] p-[5px]">{titleBot}</span></h1>
        <p className="text-[18px] text-[#555555] font-extrabold">{subtitle}</p>
        <div className="flex flex-col gap-[15px]">
          <form className="flex flex-col gap-[20px] items-start">
            <input type="text" placeholder="No of Guest"  className="py-[10px] px-[20px] w-[400px] font-bold border-[2px] rounded-[10px]"/>
            <input type="text" placeholder="Date"  className="py-[10px] px-[20px] w-[400px] font-bold border-[2px] rounded-[10px]"/>
            <input type="text" placeholder="Time"  className="py-[10px] px-[20px] w-[400px] font-bold border-[2px] rounded-[10px]"/>
            <button type="submit" className="mt-[10px] bg-[#F3274C] text-white font-bold py-[15px] rounded-2xl cursor-pointer px-[30px]">{formBtn}</button>
          </form>
        </div>
      </div>
      <div>
          <img src={img} alt="" />
        </div>
    </div>
  )
}

export default Banner
