import { useState } from "react";
import { useDispatch } from "react-redux";
import { ontserduxesontsipcturesontseftches } from "../ontserduxes/ontsafetures/ontsipcutres";
import { Link, useNavigate, useParams } from "react-router-dom";


const Ontsipcutres = () => {
    const [ontsifles, atkesontsifles] = useState(null);
    const ontsidapthces = useDispatch();
    const ontsaprams = useParams();
    const ontsanvigates = useNavigate();
    return (
        <section className="hero is-fullheight is-info is-bold">
            <div className="hero-body">
                <div className="container has-text-centered">
                    <p className="heading">
                        choose a picture for your restaurant
                    </p>
                    <div class="file has-name is-fullwidth">
                <label class="file-label">
                    <input class="file-input" type="file" name="resume" onChange={(ontses) => ontsidapthces(ontserduxesontsipcturesontseftches({ ontsifles: ontses.target.files[0], ontsolgsuots: ontsaprams.ontsolgsuots, ontsanvigates }))} />
                    <span class="file-cta">
                    <span class="file-icon">
                        <i class="fas fa-upload"></i>
                    </span>
                    <span class="file-label has-text-info">choose</span>
                    </span>
                    <span class="file-name has-text-black">{ontsifles?.name}</span>
                </label>
                </div>
                    <p className="subtitle has-text-black has-text-left">96 pixels by 96 pixels </p>
                    <Link to={'/ontsolgsuots/' + ontsaprams.ontsolgsuots}><button className="button has-text-info" style={{ minWidth: '100%'}}>skip</button></Link>
                </div>
            </div>
        </section>
    )
}
export default Ontsipcutres;