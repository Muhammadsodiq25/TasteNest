
const Taste = ({img1,img2,img3,welcome,subtitle}) => {
  return (
    <div className="flex justify-center gap-[100px] items-center mt-[200px] w-[100%]">
      <img src={img1} alt="" />
      <div className="flex flex-col gap-[20px] items-center max-w-[30%]">
        <p className="text-[18px] text-[#F3274C] font-bold">{welcome}</p>
        <h3 className="text-[50px] font-extrabold text-center">Feel The Taste <br /> of Foods</h3>
        <p className="text-center">{subtitle}</p>
        <h4 className="text-[16px] font-bold text-black">Monday to Friday – 11:30 TO 2:00</h4>
        <h3 className="font-extrabold underline decoration-1 text-[24px] text-center">+44 1298 123 987</h3>
      </div>
      <div className="felx flex-col gap-[100px] items-center">
        <img src={img2} alt="" />
        <img className="self-center" src={img3} alt="" />
      </div>
    </div>
  )
}

export default Taste
