import Card from "./card";
import './home.css'
export default function Home(){
    return (
        <div className="home-main">
            <Card
              username="JaneDoe"
              postContent="This is an awesome post!"
            />
            <Card
              username="JaneDoe"
              postContent="This is an awesome post!"
            />
            <Card
              username="JaneDoe"
              postContent="This is an awesome post!"
            />
            <Card
              username="JaneDoe"
              postContent="This is an awesome post!"
            />
        </div>
    );
}