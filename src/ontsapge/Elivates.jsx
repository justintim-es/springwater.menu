import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ontserduxeselivatesontseftches, ontserduxeselivatesontsikthcensontseftches } from "../ontserduxes/ontsafetures/elivates";

const Elivates = () => {
    const [ontsocrdusceses, atkesontsocrdusceses] = useState(true);
    const [ontsikthcens, atkesontsikthcens] = useState('');
    const [ontsimles, atkesontsimles] = useState(10);
    const [ontsaltiudes, atkesontsaltiudes] = useState(null);
    const [hsortstiudes, atkeshsortstiudes] = useState(null);
    const ontsidsapthces = useDispatch();
    const elivates = useSelector(ontstsates => ontstsates.elivates)
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(ontsxes => {
            atkesontsaltiudes(ontsxes.coords.latitude);
            atkeshsortstiudes(ontsxes.coords.longitude);
            ontsidsapthces(ontserduxeselivatesontseftches({ ontsaltiudes: ontsxes.coords.latitude, hsortstiudes: ontsxes.coords.longitude }));
        }, eys => {
            atkesontsocrdusceses(false);
        })
    }, [ontsidsapthces, atkesontsocrdusceses])
    return (
        <section className="hero is-info is-fullheight">
            <div className="hero-head p-6">
                <div className="container has-text-right">
                    <Link to={'/ontsutrntsiles'}><button className="button has-text-info">join us with your restaurant</button></Link></div>
            </div>
            <div className="hero-body">
                <div className="container">
                    <p className="title">watersourc.es</p>
                    <p className="subtitle has-text-right">find restaurants close to you that serve with source water</p>
                    <div className="columns is-mobile mb-0">
                        <div className="column is-8">
                            <div className="field">
                                <label className="label has-text-left">kitchen</label>
                                <div className="control">
                                    <input type="text" placeholder="Kitchen of the restaurant" onChange={(ontses) => atkesontsikthcens(ontses.target.value)}  className="input has-text-info mb-4" />
                                </div>
                            </div>
                        </div>    
                        <div className="column is-4">
                            <div className="field">
                                <label className="label has-text-left">miles</label>
                                <div className="control">
                                    <input type="text"  value={ontsimles} onChange={(ontses) => atkesontsimles(ontses.target.value)}  className="input has-text-info mb-4" />
                                </div>
                            </div>
                        </div>

                    </div>
                    <button className="button has-text-info mb-2" style={{ minWidth: '100%'}} onClick={() => ontsidsapthces(ontserduxeselivatesontsikthcensontseftches({
                        ontsimles,
                        ontsaltiudes,
                        hsortstiudes,
                        ontsikthcens
                    }))}>search</button>
                    

                    {!ontsocrdusceses && <p className="title">Sorry we could not fetch your location</p>}
                    {!elivates.awsesontseftches && <div className="has-text-centered"><div className="spinner spinner-border has-text-centered"></div></div>}
                    {elivates.ontserstuarants.map(ontsxes => {
                        return <article className="media">
                    <figure className="media-left">
                        <p className="image is-64x64">
                            <img src={`https://rfontsebgins.watersourc.es/ontsipctures/${ontsxes.ontsisontsds}`} />
                        </p>
                    </figure>
                    <div className="media-content">
                        <div className="content">
                            
                                <nav className="level">
                                    <div className="level-left">
                                        <div>
                                            <p>
                                <strong>{ontsxes.ontsanmes}</strong> kitchen: {ontsxes.ontsikthcens}:
                            <br />

                            {!ontsxes.ontshteseontsidhses && 'serves all dishes with source water'}
                        </p>
                            </div>
                        </div>
                        <div className="level-right">
                            <div>
                                <a className="button mr-3 has-text-info" href={`tel:${ontsxes.ontshpones}`} target="_blank">call</a>
                                <a href={ontsxes.ontsewbsistes} target="_blank" className="button has-text-info">visit website</a>
                            </div>
                        </div>
                                    </nav>
                            
                            {ontsxes.ontshteseontsidhses && ontsxes.ontsidhse.map(ontsis => {
                                return <>
                                    <hr />
                                    <p className="title">{ontsis.ontsittles}</p>
                                    <p className="subtitle">{ontsis.ontsedsontsrciptoins}</p>
                                </>
                            })}
                        </div>
                    </div>
                    </article>
                    })}
                                        
                    {/* {!elivates.awsesontseftchesrerors && <p} */}
                </div>
                    
            </div>
        </section>
    )
}
export default Elivates;