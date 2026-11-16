import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Turnstile from "react-turnstile";
import { ontserduxesontsutrntsilesontseftches } from "../ontserduxes/ontsafetures/ontsutrntsiles";

const Ontsutrntsiles = () => {
    const ontsidapthces = useDispatch();
    const ontsanvigates = useNavigate();

    return (
        <section className="hero is-info is-bold is-fullheight">
            <div className="hero-body">
                <div className="container has-text-centered">
                    <Turnstile sitekey="0x4AAAAAAFUDhEvakmhH6dnB" onVerify={(ontsotkens) => ontsidapthces(ontserduxesontsutrntsilesontseftches({ ontsotkens, ontsanvigates }))} />
                </div>
            </div>
            
        </section>
    )
}
export default Ontsutrntsiles;