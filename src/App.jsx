/** @jsxImportSource @emotion/react */
import React from 'react';
import styled from '@emotion/styled';
import myImage from './assets/image.png';
import responsive from './assets/Responsive.png';
import stack from './assets/Stack.png';
import event from './assets/Event.png';
import phone from './assets/Phone.jpeg';
import code from './assets/Code.jpeg';
import laptop from './assets/Laptop.jpeg';
import team1 from './assets/girl1.jpeg';
import team2 from './assets/boy.jpeg';
import team3 from './assets/girl2.jpeg';
import facebook from './assets/icon-facebook.svg';
import twitter from './assets/icon-twitter.svg';
import instagram from './assets/icon-instagram.svg';

const Page = styled.div`
  background: black;
  min-height: 100vh;
  `;

const Header = styled.header`
  padding: 10px 50px;
  background: #f8f9fa;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  `;

const Logo = styled.div`
  font-size: 1.2rem;
  font-weight: 500;
  cursor: pointer;
  `;

const Navs = styled.nav`
  display: flex;
  `;

const Button = styled.a`
  padding: 15px 15px;
  background: #0d6efd;
  text-decoration: none;
  color: white;
  border-radius: 0.5rem;
  transition: background 0.1s;

  &:hover {
  background: #064ef6;
  }
  `;

const Hero = styled.div`
  height: 100vh;
  width: 100%;
  position: relative;
  background-image: url(${myImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  `;

const Herotext = styled.h1`
  color: white;
  font-size: 3rem;
  margin-bottom: 3rem;
  `;

const Line = styled.span`
  display: block;
  margin-bottom: 0.5rem;
  `;

const Inputbtn = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  `;

const Input = styled.input`
  padding: 20px  8rem;
  padding-left: 15px;
  background: white;
  border: none;
  font-size: 1.2rem;
  font-weight: 400;
  border-radius: 0.5rem;
  outline: none;
  
  `;

const Herobtn = styled.button`
  padding: 20px 20px;
  background: #0d6efd;
  border: none;
  color: white;
  font-size: 1.2rem;
  font-weight: 400;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: background 0.1s;

  &:hover {
  background: #064ef6;
  }
  `;

const About = styled.div`
  height: 60vh;
  width: 100%;
  background: white;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  `;

const Aboutwrapper = styled.div`
  background: white;
  height: 90%;
  width: 90%;
  display: flex;
  justify-content: space-between;
  align-items: center;`;

const Aboutcontent = styled.div`
  height: 80%;
  width: 30%;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const Image = styled.img`
  height: 6rem;
  width: 6rem;
  margin-bottom: 15px;
`;

const Boldtext = styled.h1`
  font-weight: 500;
  font-size: 1.5rem;
  margin-bottom: 15px;
`;

const Paragraph = styled.p``;

const Aboutdetails = styled.div`
  height: 70vh;
  width: 100%;
  background: white;
  display: flex;
  justify-content: space-between;
  align-items: center;`;

const Text = styled.div`
  height: 100%;
  width: 50%;
  background: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  `;

const Textimage = styled.div`
  height: 100%;
  width: 50%;
  background-image: url(${phone});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  `;

const Codeimage = styled.div`
  height: 100%;
  width: 50%;
  background-image: url(${code});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  `;

const Laptopimage = styled.div`
  height: 100%;
  width: 50%;
  background-image: url(${laptop});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  `;

const Teams = styled.div`
  padding: 4rem 0;
  width: 100%;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  `;

const Eachteam = styled.div`
  height: 70%;
  width: 30%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  `;

const Teamfirst = styled.div`
  height: 150px;
  width: 150px;
  border-radius: 60%;
  background-image: url(${team1});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  `;

const Teamsecond = styled.div`
  height: 150px;
  width: 150px;
  border-radius: 60%;
  background-image: url(${team2});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  `;

const Teamthird = styled.div`
  height: 150px;
  width: 150px;
  border-radius: 60%;
  background-image: url(${team3});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  `;


const Teamwrapper = styled.div`
  height: 90%;
  width: 90%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  `;

const Background = styled.div`
  height: 60vh;
  width: 100%;
  position: relative;
  background-image: url(${myImage});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  `;

const Backgroundtext = styled.h1`
  font-size: 2rem;
  margin-bottom: 0;
  `;

const Footer = styled.footer`
  height: 15vh;
  width: 100%;
  background: white;
  display: flex;
  justify-content: center;
  align-items: center;
  `;

const Footerwrapper = styled.div`
  height : 90%;
  width: 90%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Links = styled.div`
  height: 100%;
  width: 45%;
  display: flex;
  align-items: center;
  gap: 30px;
  `;


const Anchor = styled.a`
  `;

const Socials = styled.div`
  height: 100%;
  width: 15%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  `;

const Facebook = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-image: url(${facebook});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  cursor: pointer;
  `;

const Twitter = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-image: url(${twitter});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  cursor: pointer;
  `;

const Instagram = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-image: url(${instagram});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  cursor: pointer;
  `;

const Copyright = styled.small`
  color: gray;`;



function App() {

  return (
    <>
    <Page>
      <Header>
      <Logo>Start Bootstrap</Logo>
      <Navs>
        <Button href="signup.html">Sign Up</Button>
      </Navs>
    </Header>
    <Hero>
      <Herotext>
        <Line>Generate more leads</Line> 
        <Line>with a professional</Line> 
        <Line>landing page!</Line>
        </Herotext>
        <Inputbtn>
          <Input placeholder="Email Address" />
          <Herobtn>Submit</Herobtn>
        </Inputbtn>
    </Hero>
    <About>
      <Aboutwrapper>
      <Aboutcontent>
        <Image src = {responsive}></Image>
        <Boldtext>Fully Responsive</Boldtext>
        <Paragraph>This theme will look great on any device, no matter the size!</Paragraph>
      </Aboutcontent>
      <Aboutcontent>
        <Image src = {stack}></Image>
        <Boldtext>Bootstrap 5 Ready</Boldtext>
        <Paragraph>Featuring the latest build of the new Bootstrap 5 framework!</Paragraph>
      </Aboutcontent>
      <Aboutcontent>
        <Image src = {event}></Image>
        <Boldtext>Easy to Use</Boldtext>
        <Paragraph>Ready to use with your own content, or customize the source files!</Paragraph>
      </Aboutcontent>
      </Aboutwrapper>
    </About>
    <Aboutdetails>
        <Text>
          <Boldtext>Fully Responsive Design</Boldtext>
          <Paragraph>
            <Line>When you use a theme created by Start</Line> 
            <Line>Bootstrap, you know that the theme will look</Line>
            <Line> great on any device, whether it's a phone,</Line>
            <Line>tablet, or desktop the page will behave</Line> responsively!
          </Paragraph>
        </Text>
        <Textimage></Textimage>
    </Aboutdetails>
        <Aboutdetails>
        <Codeimage></Codeimage>
        <Text>
          <Boldtext>Updated For Bootstrap 5</Boldtext>
          <Paragraph>
            <Line>Newly improved, and full of great utility classes,</Line> 
            <Line>Bootstrap 5 is leading the way in mobile</Line>
            <Line> responsive web development! All of the themes</Line>
            <Line>on Start Bootstrap are now using Bootstrap 5!</Line>
          </Paragraph>
        </Text>
    </Aboutdetails>
    <Aboutdetails>
        <Text>
          <Boldtext>Easy to Use & Customize</Boldtext>
          <Paragraph>
            <Line>Landing Page is just HTML and CSS with a</Line> 
            <Line>splash of SCSS for users who demand some</Line>
            <Line>deeper customization options. Out of the box,</Line>
            <Line>just add your content and images, and your new</Line>
            <Line>landing page will be ready to go!</Line>
          </Paragraph>
        </Text>
        <Laptopimage></Laptopimage>
    </Aboutdetails>
    <Teams>
      <Boldtext>What people are saying...</Boldtext>
      <Teamwrapper>
        <Eachteam>
          <Teamfirst></Teamfirst>
          <Boldtext>Margaret E.</Boldtext>
          <Paragraph>"This is fantastic! Thanks so much guys!"</Paragraph>
        </Eachteam>
        <Eachteam>
          <Teamsecond></Teamsecond>
          <Boldtext>Fred S.</Boldtext>
          <Paragraph>"Bootstrap is amazing. I've been using it to create lots of super nice landing pages."</Paragraph>
        </Eachteam>
        <Eachteam>
          <Teamthird></Teamthird>
          <Boldtext>Sarah W.</Boldtext>
          <Paragraph>"Thanks so much for making these free resources available to us!"</Paragraph>
        </Eachteam>
      </Teamwrapper>
    </Teams>
    <Background>
      <Herotext>
        <Backgroundtext>Ready to get started? Sign up now!</Backgroundtext> 
        </Herotext>
        <Inputbtn>
          <Input placeholder="Email Address" />
          <Herobtn>Submit</Herobtn>
        </Inputbtn>
    </Background>
    <Footer>
    <Footerwrapper>
      <Links>
       <Anchor href="#">About</Anchor>
       <Anchor href="#">Contact</Anchor>
       <Anchor href="#">Terms of Use</Anchor>
       <Anchor href="#">Privacy Policy</Anchor>
      </Links>
      <Copyright>&copy; Your Website 2023. All Rights Reserved</Copyright>

      <Socials>
        <Facebook></Facebook>
        <Twitter></Twitter>
        <Instagram></Instagram>
      </Socials>
    </Footerwrapper>
    </Footer>
    
    </Page>

    </>
  )
}

export default App
