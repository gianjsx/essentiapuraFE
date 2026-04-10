import CardsPerfums from "../components/CardsPerfums";
import Brands from "../components/Brands";
import SearchBar from "../components/SearchBar";

export const Home = () => {
  return (
    <div className="brandContainer">
      <Brands></Brands>
      <div className="divSearchBarHome">
        <div className="divSearch">
          <SearchBar />
        </div>
      </div>
      <div className="perfumsConatiner2">
        {/* <Test1></Test1> */}
        <CardsPerfums />
      </div>
    </div>
  );
};
