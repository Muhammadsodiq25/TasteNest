
const Header = ({logo,links}) => {
  return (
    <header className="flex justify-between items-center">
      <img src={logo} alt="" className="w-[150px] h-[100px]" />
      <nav>
        <ul className="flex gap-[30px] items-center h-[100%]">
        {links.map((link,index) => {
            return <li key={index}>
                <a href="#" className="font-mono text-[20px] cursor-pointer font-bold">{link}</a>
            </li>
        })}
        </ul>
      </nav>
      <button className="cursor-pointer rounded-[7px] bg-[#FFC222] text-white font-semibold text-[17px] py-[10px] px-[30px]">Contact Us</button>
    </header>
  )
}

export default Header
