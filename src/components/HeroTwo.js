import { Flex, Heading, Text } from "@chakra-ui/react";

const HeroTwo = () => {
  return (
    <>
      <Flex
        direction="row"
        justifyContent="center"
        alignItems="center"
        mt="10"
        w="full"
        h="auto"
        gap="20"
        wrap="wrap"
        borderBottom="1px"
        shadow="lg"
        borderColor="purple.200"
        p="10"
        backdropFilter="saturate(180%) blur(10px)"
      >
        <Flex p="10" direction="row" gap="20" wrap="wrap">
          <Flex direction="column" justifyContent="center">
            <Heading
              textShadow="1px 1px purple"
              mt="3"
              mb="5"
              as="h2"
              fontSize={{ lg: "5xl", base: "3xl" }}
              fontWeight="medium"
            >
              Let me briefly Introduce Myself
            </Heading>
            <Text
              fontSize={{ lg: "3xl", base: "2xl" }}
              fontWeight="medium"
              mt="3"
              mb="5"
            >
              Graduated with a B.E. in Computer Science in 2021 and subsequently
              joined
              <span
                style={{
                  color: "purple",
                  fontWeight: "bold",
                  marginLeft: "4px",
                  marginRight: "4px",
                }}
              >
                &nbsp;Citiustech
              </span>{" "}
              <span>as a</span>
              <span
                style={{
                  color: "purple",
                  fontWeight: "bold",
                  marginLeft: "4px",
                  marginRight: "4px",
                }}
              >
                {" "}
                Software Engineer
              </span>
            </Text>

            <Text
              fontSize={{ lg: "3xl", base: "2xl" }}
              fontWeight="medium"
              mt="3"
              mb="5"
            >
              A Frontend Developer with more than 3.5 years of experience
              <br />
              challenges his analytical and technological capacities
            </Text>
            <Text
              fontSize={{ lg: "3xl", base: "2xl" }}
              fontWeight="medium"
              mt="3"
              mb="5"
            >
              I have built/contributed to more than 7 projects includeing my
              personals one using
              <span
                style={{
                  color: "purple",
                  fontWeight: "bold",
                  marginLeft: "4px",
                  marginRight: "4px",
                }}
              >
                &nbsp;React
              </span>
              ,
              <span
                style={{
                  color: "purple",
                  fontWeight: "bold",
                  marginLeft: "4px",
                }}
              >
                &nbsp;Redux
              </span>
              ,
              <span
                style={{
                  color: "purple",
                  fontWeight: "bold",
                  marginLeft: "4px",
                }}
              >
                &nbsp;Redux Toolkit
              </span>
              &nbsp;and Modern Javascript Library and Frameworks
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </>
  );
};

export default HeroTwo;
