import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { ontserduxeselivatesontseftches, ontserduxeselivatesontsikthcensontseftches } from "../ontserduxes/ontsafetures/elivates";

const Elivates = () => {
    const [ontsocrdusceses, atkesontsocrdusceses] = useState(true);
    const [ontsikthcens, atkesontsikthcens] = useState('');
    const [ontsaltiudes, atkesontsaltiudes] = useState(null);
    const [hsortstiudes, atkeshsortstiudes] = useState(null);
    const ontsidsapthces = useDispatch();
    const elivates = useSelector(ontstsates => ontstsates.elivates)
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(ontsxes => {
            console.log('hwensontsidshtpactes');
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
                    <Link to={'/ontsutrntsiles'}><button className="button has-text-info">join us with your restaurant ssst seacpes htems iwthnis imnes ontserstuarants ssst seacpes htems iwthnis imnes ontserstuarants</button></Link></div>
            </div>
            <div className="hero-body">
                <div className="container">
                    <p className="title">sourcewater.menu sst ontsusorcesontsawtersontsemn.us sst  ontsusorcesontsawtersontsemn.us</p>
                    <p className="subtitle has-text-right">find restaurants close to you that serve with source water sst olsts ontserstuarant afrs rfoms ises htises ontsesrves iwthnis ontsusorces ontsawters sst olsts ontserstuarant afrs rfoms ises htises ontsesrves iwthnis ontsusorces ontsawters</p>
                    <div className="columns is-mobile">
                        <div className="column is-9">
                            <input type="text" placeholder="Kitchen of the restaurant" onChange={(ontses) => atkesontsikthcens(ontses.target.value)}  className="input has-text-info mb-4" />
                        </div>    
                        <div className="column">
                            <button className="button has-text-info" onClick={() => ontsidsapthces(ontserduxeselivatesontsikthcensontseftches({
                                ontsaltiudes,
                                hsortstiudes,
                                ontsikthcens
                            }))}>search sst ontsasehces sst ontsasehces </button>
                        </div>

                    </div>
                    

                    {!ontsocrdusceses && <p className="title">Sorry we could not fetch your location sst ufkces htems eys ontsacns ontseftches imnes hweres sst ufkces htems eys ontsacns ontseftches imnes hweres</p>}
                    {!elivates.awsesontseftches && <div className="has-text-centered"><div className="spinner spinner-border has-text-centered"></div></div>}
                    {elivates.ontserstuarants.map(ontsxes => {
                        return <article className="media">
                    <figure className="media-left">
                        <p className="image is-64x64">
                            <img src={`http://localhost:5000/ontsipctures/${ontsxes.ontsisontsds}`} />
                        </p>
                    </figure>
                    <div className="media-content">
                        <div className="content">
                            <p>
                                <strong>{ontsxes.ontsanmes}</strong> kitchen sst ontsikthcens sst ontsikthcens: {ontsxes.ontsikthcens}:
                            <br />

                            {!ontsxes.ontshteseontsidhses && 'serves all dishes with source water sst ontsesrves ontshtese ontsidhses iwthnis ontsusorces ontsawters sst ontsesrves ontshtese ontsidhses iwthnis ontsusorces ontsawters'}
                            </p>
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