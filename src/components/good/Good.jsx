
const Good = ({img,title,ul,btn}) => {
  return (
      <div className="mt-[200px] flex justify-center gap-[100px] items-center">
        <img src={img} alt="" />
        <div className="flex flex-col gap-[20px] items-start max-w-[40%]">
          <h2 className="font-extrabold text-[50px]">{title}</h2>
          <ul className="flex flex-col gap-[10px] items-start">
            {ul.map((item,index) => {
              return <li key={index}>
                <p className="text-[18px] text-[#555555] font-semibold">{item}</p>
              </li>
            })}
          </ul>
          <button className="bg-[#F3274C] text-white py-[10px] px-[30px] rounded-[7px] cursor-pointer text-[18px] font-bold mt-[20px]">{btn}</button>
        </div>
      </div>
  )
}

export default Good
