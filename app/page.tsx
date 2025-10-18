import Container from "@/components/Container";
import { Button } from "@/components/ui/button";
import React from "react";

const Home = () => {
  return (
    <Container >
      <div className="text-xl font-semibold">Home</div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis
        repudiandae in possimus, incidunt facilis omnis, debitis atque culpa
        autem, dicta quia voluptas sequi? Adipisci ea nobis magni recusandae
        asperiores saepe sit expedita ab voluptate quae, ut facere debitis cum,
        voluptatem tempore mollitia quibusdam ratione vero numquam sequi
        nesciunt laboriosam dolorem.
      </p>
      <Button size="lg">Check out</Button>
    </Container>
  );
};

export default Home;
