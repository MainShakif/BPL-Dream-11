import logo from "../assets/logo.png";

const Nav = () => {
  return (
    <nav>
      <div className="flex justify-between items-center max-w-7xl mx-auto mt-7">
        <img src={logo} alt="" />
        <div className="flex gap-4 items-center">
          <ul className="flex gap-4">
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a>Players</a>
            </li>
            <li>
              <a href="">Features</a>
            </li>
            <li>
              <a href="">Schedules</a>
            </li>
          </ul>
          <button className="btn btn-outline ">0 Coin</button>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
