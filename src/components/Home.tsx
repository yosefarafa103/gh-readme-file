import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const Home = () => {
  return (
    <section className="h-svh flex items-center justify-center">
      <section className="max-sm:flex max-sm:flex-col">
        <h3>Create your perfect README in seconds</h3>
        <Button variant="green" className="mx-auto mt-3 font-semibold">
          <Link to="generator">Start Now</Link>
        </Button>
      </section>
    </section>
  );
};

export default Home;
