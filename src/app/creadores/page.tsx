import "./creadores.css";
import CreatorCard from "./CreatorCard";

export default function Page() {
    return (
        <div className="mainContainer">
            <div className="container">

                <CreatorCard title="IO" img="/IO.png" width={150} height={200} />
                <CreatorCard title="Sarabia" img="/SARABIA.jpeg" width={150} height={150} />
                <CreatorCard title="CarloSpak" img="/SPAK.png" width={160} height={100} />

            </div>
        </div>

    );
}
