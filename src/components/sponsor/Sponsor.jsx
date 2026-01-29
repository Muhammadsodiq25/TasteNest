
const Sponsor = ({img1,img2,img3,img4,img5,img6}) => {
  return (
    <div className="flex flex-col gap-[50px] justify-center items-center mt-[150px]">
        <h1 className="text-[30px] font-mono font-extrabold">Highly Trusted Sponsor</h1>
        <div className="flex gap-[100px] items-center-safe justify-center">
            <img src={img1} className="w-[100px] h-[100px]" alt="" />
            <img src={img2} className="w-[100px] h-[100px]" alt="" />
            <img src={img3} className="w-[100px] h-[100px]" alt="" />
            <img src={img4} className="w-[100px] h-[100px]" alt="" />
            <img src={img5} className="w-[100px] h-[100px]" alt="" />
            <img src={img6} className="w-[100px] h-[100px]" alt="" />
        </div>
    </div>
  )
}

export default Sponsor
