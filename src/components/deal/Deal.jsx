
const Deal = ({title,img,ul,btn}) => {
  return (
    <div className="flex justify-center items-center mt-[200px] gap-[100px]">
      <div className="flex flex-col gap-[20px] items-start">
        <h3 className="text-[40px] font-extrabold">{title}</h3>
        <ul className="grid grid-cols-2 gap-[20px]">
          {ul.map((item,index) => {
            return <li key={index}>
              <p className="font-bold text[#555555] text-[16px]">{item}</p>
            </li>
          })}
        </ul>
        <button className="bg-[#F3274C] py-[10px] px-[30px] text-white font-bold rounded-[12px] text-[16px] mt-[20px]">{btn}</button>
      </div>
      <div>
        <img src={img} alt="" />
      </div>
    </div>
  )
}

export default Deal
