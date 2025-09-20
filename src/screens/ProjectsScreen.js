import { Flex, Heading } from "@chakra-ui/react";
import { ProjectCard } from "../components/Card";
import Particle from "../components/Particles";

const ProjectsScreen = () => {
  return (
    <>
      <Particle />
      <Flex
        w="full"
        direction="column"
        justifyContent="center"
        alignItems="center"
        mt="86px"
        py="10"
        zIndex="100"
      >
        <Flex
          mt="40px"
          direction="column"
          justifyContent="center"
          alignItems="center"
        >
          <Heading
            as="h2"
            fontSize={{ lg: "5xl", base: "3xl" }}
            fontWeight="medium"
          >
            My Recent Projects
          </Heading>
        </Flex>
        <Flex direction="row" justifyContent="center" wrap="wrap">
          <ProjectCard
            source="https://youtube-frontend-app.netlify.app/"
            git="https://github.com/Nazimkhan1212/Youtube"
            src="youtube.png"
            desc="Youtube clone where you can search video, play and live chat."
          />
          <ProjectCard
            source="https://netflix-gpt-16852.web.app/"
            git="https://github.com/Nazimkhan1212/netflix-gpt"
            src="netflix.png"
            desc="NetflixGPT where you can browse, search movies to AI and sign in/up"
          />{" "}
          <ProjectCard
            source="https://swizzy-food-app.netlify.app/"
            git="https://github.com/Nazimkhan1212/swizzy"
            src="swizzy.png"
            desc="Food app using swigg's live API, here you can search and add items into cart"
          />{" "}
          <ProjectCard
            source="https://pokemonviewer.netlify.app/"
            git="https://github.com/Nazimkhan1212/Pokemon-viewer"
            src="pokemon.png"
            desc="Javascript App. It Displays Pokemons using Poke Api."
          />{" "}
          <ProjectCard
            source="https://dresswell.cyclic.app/"
            git="https://github.com/Nazimkhan1212/dresswell"
            src="dresswell.png"
            desc="This is a Full Stack Javascript web App for ecommerce store "
          />{" "}
        </Flex>
      </Flex>
    </>
  );
};

export default ProjectsScreen;
