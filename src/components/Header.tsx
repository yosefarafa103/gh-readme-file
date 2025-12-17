import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="bg-[#757bc8] p-3 text-white sm:px-[10%]">
            <Link to="/" >GitHub README Generator</Link>
        </header>
    )
}

export default Header
