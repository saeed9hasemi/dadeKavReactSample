import { Link } from "react-router-dom";
import Container from "../container/Container";

function Header() {
  return (
    <div className="sticky top-0 w-full bg-slate-800/80 backdrop-blur-2xl">
      <Container>
        <div className="w-full py-3 flex justify-center items-center gap-6 ">
          <Link to={"/"} className="hover:text-white">
            Home
          </Link>
          <Link to={"/inline"} className="hover:text-white">
            inline CSS
          </Link>
          <Link to={"/external"} className="hover:text-white">
            external CSS
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default Header;
